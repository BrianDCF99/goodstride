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

Set `WAITLIST_WEBHOOK_URL` to a durable automation or database webhook before opening the site publicly. If the destination requires bearer authentication, also set `WAITLIST_WEBHOOK_TOKEN`. The server sends this JSON contract:

```json
{
  "email": "person@example.com",
  "city": "Toronto",
  "dogName": "Moose",
  "createdAt": "2026-07-25T12:00:00.000Z"
}
```

The webhook must respond with an HTTP `2xx` status. Without a webhook, the form returns an honest “opening shortly” message and never displays a fake success.

## Image assets

- `public/images/goodstride-hero.webp`
- `public/images/goodstride-trust.webp`
- `public/brand/goodstride-logo.svg`
- `public/brand/goodstride-mark.svg`
