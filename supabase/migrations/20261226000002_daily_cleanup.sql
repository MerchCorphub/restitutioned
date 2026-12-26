-- Runs the 24-month cleanup every day at 08:10 UTC.
create extension if not exists pg_cron;
select cron.schedule('delete-old-contact-requests', '10 8 * * *', 'select public.delete_old_contact_requests()');
