begin;

create table public.owner_service_followups (
  application_id uuid primary key references public.customer_applications(id) on delete cascade,
  callback_status text not null default 'pending' check (callback_status in ('pending','retry','contacted','closed')),
  esign_status text not null default 'not_requested' check (esign_status in ('not_requested','pending','arranged','completed_external')),
  esign_requested boolean not null default false,
  updated_at timestamptz not null default now(),
  check (esign_requested = (esign_status <> 'not_requested'))
);
alter table public.owner_service_followups enable row level security;
revoke all on public.owner_service_followups from public, anon, authenticated;
grant select on public.owner_service_followups to authenticated;
grant update (callback_status, esign_status) on public.owner_service_followups to authenticated;
create policy "verified owner reads followups" on public.owner_service_followups for select to authenticated
  using ((select private.is_punjab_csc_owner()));
create policy "verified owner updates followups" on public.owner_service_followups for update to authenticated
  using ((select private.is_punjab_csc_owner())) with check ((select private.is_punjab_csc_owner()));

create function private.create_service_followup() returns trigger
language plpgsql security definer set search_path = '' as $function$
begin
  if new.intake_version = 1 and coalesce(new.notes, '') not like '%Incomplete draft.%' then
    insert into public.owner_service_followups(application_id, esign_requested, esign_status)
    values (new.id, new.esign_consent, case when new.esign_consent then 'pending' else 'not_requested' end)
    on conflict (application_id) do nothing;
  end if;
  return new;
end;
$function$;
revoke all on function private.create_service_followup() from public, anon, authenticated;
create trigger create_service_followup after insert on public.customer_applications
  for each row execute function private.create_service_followup();

create function private.touch_service_followup() returns trigger
language plpgsql set search_path = '' as $function$
begin
  new.updated_at := pg_catalog.clock_timestamp();
  return new;
end;
$function$;
revoke all on function private.touch_service_followup() from public, anon, authenticated;
create trigger touch_service_followup before update on public.owner_service_followups
  for each row execute function private.touch_service_followup();

insert into public.owner_service_followups(application_id, esign_requested, esign_status)
select id, esign_consent, case when esign_consent then 'pending' else 'not_requested' end
from public.customer_applications
where intake_version = 1 and deleted_at is null and coalesce(notes, '') not like '%Incomplete draft.%'
on conflict (application_id) do nothing;
commit;
