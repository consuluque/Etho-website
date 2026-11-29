-- Where the dog hangs out: the optional postcode from the last step of
-- the dog profile modal. Written to Supabase only, not to Loops.
--
-- Run in the Supabase SQL editor. Safe to run twice.

alter table public.waitlist_leads add column if not exists postcode text;
