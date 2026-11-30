# Japan Naukri Career Intelligence

An interactive career-awareness portal for students exploring work in Japan. It supports independent student exploration and is not primarily a job-application system.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Explore the portal

- `/` — Home dashboard and illustrative salary-versus-expenses example.
- `/industries` — Search ten industry profiles and example occupations.
- `/careers` — Search occupation profiles, responsibilities and skill themes.
- `/jobs` — Browse employer vacancy listings, distinct from general career profiles.
- `/salary` — Browse salary figures reported in vacancy listings.
- `/cost-of-living` — Compare two cities using monthly expense estimates you enter.
- `/advisor` — Existing preference-based career suggestions.
- `/admin/login` — Separate admin email/password sign-in.
- `/admin` — Protected workspace for reviewing vacancy details and trend data.

## Data and verification

Industry and occupation profiles are educational examples, not employer-verified job descriptions or guarantees. The salary explorer shows vacancy figures, not industry averages; confirm the pay period and gross/net basis with the original listing. Configure `ADZUNA_APP_ID` and `ADZUNA_APP_KEY` to request live listings through the jobs API. Without live credentials, the API returns clearly labelled fictional demonstration listings.

The cost-of-living explorer does not prefill city averages. Enter and verify figures from sources appropriate to your assumptions. This project does not yet include a verified statistics database, company directory, admin publishing workflow or visa-eligibility determination.

The home dashboard reports whether the vacancy feed is live or using explicitly labelled fictional examples. Official labour-demand and wage statistics are not connected. Vacancy salary figures must not be interpreted as official wage averages.

## Admin sign-in setup

Copy `.env.example` to `.env.local`, then set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and a comma-separated `ADMIN_EMAILS` allowlist. Create admin accounts directly in the Supabase project and disable public sign-ups; the app has no registration form. Only authenticated users whose email is on the server-side allowlist can open `/admin`.

The protected workspace describes the listing and trend checks the team must perform, but saving review decisions and publishing verified records still requires the database workflow to be connected.

## Checks

```bash
npm run lint
npm run build
```
