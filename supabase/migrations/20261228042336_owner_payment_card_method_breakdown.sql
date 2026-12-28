-- Keep owner-ledger entries distinct by method without enabling customer checkout.
alter table public.owner_payment_records
  drop constraint if exists owner_payment_records_method_check;

alter table public.owner_payment_records
  add constraint owner_payment_records_method_check
  check (
    method is null
    or method in (
      'upi',
      'gpay',
      'phonepe',
      'paytm',
      'cash',
      'bank_transfer',
      'card',
      'credit_card',
      'debit_card',
      'atm_card',
      'other'
    )
  );
