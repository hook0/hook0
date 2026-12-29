//! Orderly stop of the background tasks that must not be cut off mid-item.
//!
//! Once `main` returns, the runtime drops whatever is still spawned, wherever it
//! happens to be waiting. That is harmful for a task that records an item as sent
//! before sending it: the item is never sent, and nothing says so. It also
//! happens outside of the Tokio runtime, where dropping the last handle on
//! lettre's SMTP pool panics because the pool spawns a task to close its
//! connections.
//!
//! Such a task is spawned in a [`JoinSet`], checks a [`CancellationToken`] between
//! two items, and is waited for by [`stop`] while the runtime is still alive.

use std::pin::pin;
use std::time::Duration;
use tokio::task::JoinSet;
use tokio::time::timeout;
use tokio_util::sync::CancellationToken;
use tracing::{error, info, warn};

use crate::matomo::MATOMO_TRACKING_TIMEOUT;

/// How long [`stop`] waits for the tasks before it aborts them. An idle task stops
/// at once, and calls to remote servers have their own, shorter limits, so this
/// mostly matters when the database hangs: housekeeping queries have no limit.
pub const STOP_TIMEOUT: Duration = Duration::from_secs(20);

/// How long [`finish_item`] lets an item run once its task is asked to stop.
///
/// There has to be a limit because lettre applies its timeout to the connection
/// only: a mail server that accepts it and then goes quiet blocks a send forever.
pub const STOP_ITEM_TIMEOUT: Duration = Duration::from_secs(15);

// Tasks release their claim when their current send fails, so a hanging send has
// to be given up before the task is aborted. This leaves time for the release but
// does not guarantee it: the database can hang too.
const _: () = assert!(STOP_TIMEOUT.as_secs() > MATOMO_TRACKING_TIMEOUT.as_secs());
const _: () = assert!(STOP_TIMEOUT.as_secs() > STOP_ITEM_TIMEOUT.as_secs());

/// Ask `tasks` to stop through `stop_signal`, then wait for them.
///
/// Tasks still running after `time_limit` are aborted. Either way they are all
/// dropped when this returns, so it must be awaited before the runtime ends.
pub async fn stop(stop_signal: &CancellationToken, mut tasks: JoinSet<()>, time_limit: Duration) {
    stop_signal.cancel();
    if tasks.is_empty() {
        return;
    }

    info!("Waiting for {} background task(s) to stop", tasks.len());
    let all_stopped = timeout(time_limit, async {
        while let Some(result) = tasks.join_next().await {
            if let Err(e) = result {
                error!("A background task crashed: {e}");
            }
        }
    })
    .await;

    if all_stopped.is_err() {
        warn!(
            "{} background task(s) did not stop within {time_limit:?} and will be aborted; the item each one was processing may be lost",
            tasks.len()
        );
        tasks.shutdown().await;
    }
}

/// Run `item`, which has no time limit of its own, to its end. Once `stop_signal`
/// is cancelled it only gets `time_limit` more, and `None` means it was given up.
///
/// There is no limit before that on purpose. Giving up on an email puts its
/// connection back in lettre's pool in an unknown state, where the next email
/// would pick it up. That is only harmless when the process is about to end.
///
/// So the caller may wait here until the shutdown, and must not hold anything that
/// other tasks wait for, such as the housekeeping permit.
pub async fn finish_item<F: Future>(
    item: F,
    stop_signal: &CancellationToken,
    time_limit: Duration,
) -> Option<F::Output> {
    let mut item = pin!(item);
    match stop_signal.run_until_cancelled(item.as_mut()).await {
        Some(output) => Some(output),
        None => timeout(time_limit, item).await.ok(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::Cell;
    use std::rc::Rc;
    use tokio::runtime::Handle;
    use tokio::time::sleep;

    /// Records whether it was dropped inside of a Tokio runtime, which is what
    /// lettre's SMTP pool needs in order not to panic.
    struct RuntimeProbe(Rc<Cell<Option<bool>>>);

    impl Drop for RuntimeProbe {
        fn drop(&mut self) {
            self.0.set(Some(Handle::try_current().is_ok()));
        }
    }

    /// A task that is busy when the signal comes gets to finish its item.
    #[actix_web::test]
    async fn a_task_finishes_its_current_item() {
        let stop_signal = CancellationToken::new();
        let finished = Rc::new(Cell::new(false));
        let mut tasks = JoinSet::new();

        let task_signal = stop_signal.clone();
        let task_finished = finished.clone();
        tasks.spawn_local(async move {
            task_signal.cancelled().await;
            sleep(Duration::from_millis(50)).await;
            task_finished.set(true);
        });

        stop(&stop_signal, tasks, Duration::from_secs(10)).await;

        assert!(finished.get(), "the task must not be cut off mid-item");
    }

    /// A task that never stops by itself cannot block the shutdown, and what it
    /// owns is still dropped inside of the runtime.
    #[actix_web::test]
    async fn a_stuck_task_is_dropped_inside_the_runtime() {
        let stop_signal = CancellationToken::new();
        let dropped_in_runtime = Rc::new(Cell::new(None));
        let mut tasks = JoinSet::new();

        let probe = RuntimeProbe(dropped_in_runtime.clone());
        tasks.spawn_local(async move {
            let _probe = probe;
            std::future::pending::<()>().await;
        });

        timeout(
            Duration::from_secs(5),
            stop(&stop_signal, tasks, Duration::from_millis(50)),
        )
        .await
        .expect("a stuck task must be aborted at the time limit");

        assert_eq!(dropped_in_runtime.get(), Some(true));
    }

    /// A crashed task must not keep the others from being waited for.
    #[actix_web::test]
    async fn a_crashed_task_does_not_hide_the_others() {
        let stop_signal = CancellationToken::new();
        let finished = Rc::new(Cell::new(false));
        let mut tasks = JoinSet::new();

        tasks.spawn_local(async { panic!("expected by the test") });
        let task_finished = finished.clone();
        tasks.spawn_local(async move {
            sleep(Duration::from_millis(50)).await;
            task_finished.set(true);
        });

        stop(&stop_signal, tasks, Duration::from_secs(10)).await;

        assert!(finished.get());
    }

    /// The signal does not cut off an item that can still end in time.
    #[actix_web::test]
    async fn an_item_can_finish_after_the_signal() {
        let stop_signal = CancellationToken::new();
        let item = async {
            stop_signal.cancel();
            sleep(Duration::from_millis(50)).await;
            "done"
        };

        let output = finish_item(item, &stop_signal, Duration::from_secs(10)).await;

        assert_eq!(output, Some("done"));
    }

    /// A stuck item is given up, but only once the task is asked to stop.
    #[actix_web::test]
    async fn a_stuck_item_is_given_up_after_the_signal() {
        let stop_signal = CancellationToken::new();
        let time_limit = Duration::from_millis(50);
        let mut item = pin!(finish_item(
            std::future::pending::<()>(),
            &stop_signal,
            time_limit
        ));

        assert!(
            timeout(time_limit * 4, item.as_mut()).await.is_err(),
            "there is no time limit before the signal"
        );

        stop_signal.cancel();
        let output = timeout(Duration::from_secs(5), item)
            .await
            .expect("a stuck item must be given up at the time limit");
        assert_eq!(output, None);
    }
}
