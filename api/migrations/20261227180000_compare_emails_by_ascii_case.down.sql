-- Fails, and changes nothing, if two accounts have addresses that the previous collation considers equal: one of
-- them has to be removed or changed first.

set local lock_timeout = '10s';

create collation if not exists case_insensitive (provider = icu, locale = 'und-u-ks-level2', deterministic = false);

drop index iam.user_email_lower_idx;

alter table iam."user" alter column email set data type text collate case_insensitive;

alter table iam."user" add constraint user_email_key unique (email);
