# Mews Onboarding Challenge

The original A Lota Beds guide remains at `/` and uses its existing browser-local progress and notification integration. The new challenge is at `/challenge/`.

## Deploy and configure

1. Connect a dedicated Neon Postgres database to this Vercel project through Storage for the intended environment. Supply its pooled URL as `DATABASE_URL` (or `POSTGRES_URL`). Do not reuse a database from another app.
2. Set `CHALLENGE_SESSION_SECRET` to a cryptographically random secret of at least 32 characters. Generate a private admin token in the format `adm.<random 32 bytes as base64url>`; set only its SHA-256 hexadecimal hash in `CHALLENGE_ADMIN_HASH`. Never commit the secret, token, or database URL.
3. Deploy. The checked-in initial schema in `lib/schema.mjs` creates the dedicated challenge table and index idempotently on first authenticated use. To sign in as the admin, enter the private token at `/challenge/`.
4. Add a hotel with a participant display name, hotel name, slogan, logo, locality, currency, and optional fixed illustrative price multiplier. Copy the invitation before closing the dialog; the invite grants access to that participant's hotel only. Replacing an invitation invalidates old sessions. Participants may view the cohort leaderboard; only admins can create and edit hotels, rotate invites, pause profiles, and export reports.
5. For the original participant, enable the legacy progress import option and use the original logo. Once invited on the original production hostname, they can explicitly import existing progress from the same browser and browser profile that stored it. Nothing is cleared from the original guide.

The score is 100 points per checked activity (38 total), with seven section achievements. Equal task totals share a rank; all hotel scenarios have 28 virtual rooms. Checkmarks indicate self-reported training completion, not verified changes in Mews. The guide's financial/legal examples are fictional and trainer-confirmed, not location-specific legal advice. The separate sample modes at `/challenge/?demo=1` and `/challenge/?demo=admin` contain synthetic data, do not call the shared API, and do not persist changes.

## Checks

Run `npm ci`, `npm test`, and `npm run build`. Vercel serves the original files unchanged and the new UI from the public build output. Server-side secrets and Postgres code are not copied into that output.
