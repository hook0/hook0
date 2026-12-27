-- Two email addresses are equal when they are identical apart from the case of ASCII letters.
--
-- Under the "C" collation, lower() only changes A to Z, whatever the locale of the database. Queries that look
-- an account up by its address must fold both sides the same way:
--
--   where lower(email) = lower($1 collate "C")
--
-- Addresses stay stored as they were typed. No existing account can break the new unique index: addresses that
-- are equal for it were already equal for the constraint it replaces.

-- Every login reads this table and would queue behind the lock taken below. If it is not available quickly (a
-- backup is running, for instance), give up: nothing is changed, and the migration runs again at the next start.
set local lock_timeout = '10s';

alter table iam."user" drop constraint user_email_key;

alter table iam."user" alter column email set data type text collate "C";

create unique index user_email_lower_idx on iam."user" (lower(email));

-- Not qualified on purpose: depending on how the instance was installed, it is in public or in pg_catalog.
drop collation if exists case_insensitive;
