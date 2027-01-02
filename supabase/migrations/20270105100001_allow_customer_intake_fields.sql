-- Keep server-generated consent timestamps outside customer insert privileges.
grant insert (intake_version, applicant_age, esign_consent)
  on public.customer_applications to authenticated;
