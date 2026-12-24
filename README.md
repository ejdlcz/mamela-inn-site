# Mamela's Inn website
React + Vite single-page site with direct booking through Supabase.

## Run locally
Needs Node.js 20 or newer.

    npm install
    npm run dev

With no keys it runs in **demo mode** (sample rooms, nothing saved). Open the address Vite prints;
double-clicking `index.html` will not work.

## Connect Supabase
1. Copy `.env.example` to `.env`; fill in your project URL and **anon** key (never `service_role`).
2. Read the warning at the top of `supabase/rls_policies.sql`, then run it in the Supabase SQL Editor.
3. Restart `npm run dev`.

## Map your table and column names
- Edit the `db` object in `src/config/siteConfig.js` (change the right-hand values only).
- Make the same renames in `supabase/rls_policies.sql`, which uses the default names.
- Statuses that block dates are `pending`, `confirmed`, `checked_in`; new web bookings are `pending`.
- The SQL assumes a new booking needs no other required columns. If your PMS has more, give them defaults.

## Edit content
Text, contacts, map, amenities and fees are in `src/config/siteConfig.js`. Colors and fonts are in
`src/styles/variables.css`. Images go in a `public/` folder. If you change fees, update `flat_fee` in the SQL.

## Push to GitHub and deploy
    git init
    git add .
    git commit -m "Initial site"
    git branch -M main
    git remote add origin https://github.com/YOUR_USER/mamela-inn-site.git
    git push -u origin main

In the repo: Settings > Pages > Source: **GitHub Actions**. Under Settings > Secrets and variables >
Actions, add `SUPABASE_URL` and `SUPABASE_ANON_KEY`, then run the workflow again. Without them the
published site stays in demo mode.

## Before taking real bookings
- Replace every [bracketed] placeholder and the sample fee.
- Pending requests hold dates, so cancel fake or stale ones in your PMS. Consider adding a CAPTCHA.
- No email or SMS is sent. Check your PMS for new pending bookings.
- You collect personal data: add a privacy notice (Philippine Data Privacy Act).
