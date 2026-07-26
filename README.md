# Goodstride

Goodstride is a conversion-focused waitlist landing page for a mobile dog treadmill service made for large city dogs.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

`npm run build` creates a Sites-compatible Vinext bundle in `dist/`, including the runtime entrypoint and hosting metadata.

## Waitlist storage

The waitlist is backed by Supabase and uses a server-only service-role key. Browser code never receives database credentials.

1. Create a Supabase project.
2. Open Supabase’s SQL editor and run:

   `supabase/migrations/20260725000000_create_waitlist_signups.sql`

3. Copy `.env.example` to `.env` if needed, then fill in:

```dotenv
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

4. Restart the development server after changing environment variables.

Signups appear in `public.waitlist_signups`. The `public.waitlist_interest_by_city` view summarizes demand by city. Repeated submissions with the same normalized email do not create duplicate rows.

For Sites production, set the same two variables in the site’s runtime environment and deploy a saved version. Never use a `NEXT_PUBLIC_` prefix for the service-role key.

## Image assets

- `public/images/goodstride-hero.webp`
- `public/images/goodstride-trust.webp`
- `public/images/goodstride-every-dog.webp`
- `public/images/goodstride-senior-care.webp`
- `public/images/goodstride-doorstep.webp`
- `public/brand/goodstride-logo.svg`
- `public/brand/goodstride-mark.svg`
