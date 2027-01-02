-- Store the applicant's stated age and separate permission to arrange e-sign.
-- Consent is not an electronic signature or proof of government eligibility.
alter table public.customer_applications
  add column if not exists intake_version smallint not null default 0,
  add column if not exists applicant_age integer,
  add column if not exists esign_consent boolean not null default false,
  add column if not exists esign_consented_at timestamptz;

alter table public.customer_applications
  add constraint customer_application_intake_version_check check (intake_version in (0, 1)),
  add constraint customer_application_age_check check (applicant_age is null or applicant_age between 0 and 120),
  add constraint customer_application_intake_age_required check (intake_version = 0 or applicant_age is not null),
  add constraint customer_application_esign_time_check check (esign_consent = (esign_consented_at is not null));

create or replace function public.record_application_esign_consent_time()
returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.esign_consented_at := case when new.esign_consent then now() else null end;
  elsif new.esign_consent is distinct from old.esign_consent then
    new.esign_consented_at := case when new.esign_consent then now() else null end;
  else
    new.esign_consented_at := old.esign_consented_at;
  end if;
  return new;
end;
$$;
revoke all on function public.record_application_esign_consent_time() from public, anon, authenticated;
create trigger customer_application_esign_consent_time
  before insert or update on public.customer_applications
  for each row execute function public.record_application_esign_consent_time();
