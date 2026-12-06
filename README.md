# Tomebot waitlist

The public waitlist page for Tomebot, served by GitHub Pages.

- `index.html` adds an address through the `join_waitlist` database function.
- `privacy.html` says what the waitlist keeps, and removes an address through `leave_waitlist`.
- Both functions live in the private Tomebot repo, `supabase/migrations/003_waitlist.sql` and `004_leave_waitlist.sql`.
  The key in `waitlist.js` is Supabase's public key. It can call those two functions and can't read the list.
