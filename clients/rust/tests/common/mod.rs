//! What more than one suite of this client needs.

use actix_web::rt::net::TcpSocket;
use url::Url;

/// An API that refuses every connection, for as long as the socket is held.
///
/// The port is bound but never listened on, so nothing else can be given it meanwhile. A hardcoded
/// port is not refused everywhere: under WSL's mirrored networking, connecting to one that nothing
/// has bound times out instead.
pub fn refusing_api() -> (TcpSocket, Url) {
    let socket = TcpSocket::new_v4().expect("a socket can be opened");
    socket
        .bind(([127, 0, 0, 1], 0).into())
        .expect("a loopback port is available to bind");
    let address = socket
        .local_addr()
        .expect("a bound socket has a local address");
    let base_url =
        Url::parse(&format!("http://{address}")).expect("a loopback address parses as a URL");

    (socket, base_url)
}
