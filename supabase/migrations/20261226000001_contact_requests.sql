-- Contact requests from restitutioned.com. Only topic, email, consent and time are stored.
create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  topic text not null check (topic in ('cle', 'faculty', 'ready', 'manage', 'sponsors', 'general')),
  email text not null check (char_length(email) between 5 and 254 and position('@' in email) > 1),
  consent_text text not null,
  created_at timestamptz not null default now(),
  answered_at timestamptz
);
create index contact_requests_created_at on public.contact_requests (created_at);
create index contact_requests_email on public.contact_requests (lower(email));

-- People who asked not to be emailed. Check this list before sending anything.
create table public.do_not_email (
  email text primary key check (email = lower(email)),
  added_at timestamptz not null default now()
);

-- Closed to the public: security is on and there are no public rules.
alter table public.contact_requests enable row level security;
alter table public.do_not_email enable row level security;
revoke all on public.contact_requests, public.do_not_email from public, anon, authenticated;
grant select, insert, update, delete on public.contact_requests, public.do_not_email to service_role;

-- Saves one request. A repeat of the same email and topic within a day is not stored twice.
-- The hourly cap limits spam without recording visitors' IP addresses.
create function public.submit_contact_request(p_topic text, p_email text)
returns text
language plpgsql
security invoker
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtext('submit_contact_request'));
  if exists (
    select 1 from public.contact_requests
    where lower(email) = lower(p_email) and topic = p_topic and created_at > now() - interval '1 day'
  ) then
    return 'saved';
  end if;
  if (select count(*) from public.contact_requests where created_at > now() - interval '1 hour') >= 100 then
    return 'busy';
  end if;
  insert into public.contact_requests (topic, email, consent_text)
  values (p_topic, p_email, 'Merch Corporation may email me about this topic. I can ask to stop at any time. I have read the privacy policy.');
  return 'saved';
end;
$$;

-- Matches the 24 months promised in the privacy policy. Change both together.
create function public.delete_old_contact_requests()
returns void
language sql
security invoker
set search_path = ''
as $$
  delete from public.contact_requests where created_at < now() - interval '24 months';
$$;

revoke all on function public.submit_contact_request(text, text) from public, anon, authenticated;
revoke all on function public.delete_old_contact_requests() from public, anon, authenticated;
grant execute on function public.submit_contact_request(text, text) to service_role;
