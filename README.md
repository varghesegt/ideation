# Ideation Education Services Website

Production Next.js (App Router, static export) website for **Ideation Education Services** — study abroad guidance, 25+ global destinations, 12+ education loan & NBFC partners with an interactive EMI estimator, student stories, study guides, and enquiry workflows.

**Live site:** https://varghesegt.github.io/ideation/  
**Contact email:** `ideationeduservices@gmail.com`

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Quality Checks & Static Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

For a GitHub Pages subpath build (identical to CI):

```bash
# PowerShell
$env:GITHUB_ACTIONS="true"; npm run build
```

## Optional Production Integrations

Copy `.env.example` to `.env.local` (for local dev) or configure matching **Repository Variables / Secrets** on GitHub Actions to enable optional features without changing code:

| Variable | GitHub Location | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Variable | Canonical site URL when moving to a custom domain |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Secret | Enables silent direct inbox delivery via Web3Forms |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Variable | Custom HTTPS POST endpoint for form submissions |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Variable | Adds WhatsApp chat links (digits only, e.g. `919XXXXXXXXX`) |
| `NEXT_PUBLIC_CONTACT_PHONE` | Variable | Displays clickable phone number in Contact and Footer |
| `NEXT_PUBLIC_BOOKING_URL` | Variable | Adds Cal.com / Calendly booking links in forms & contact page |
| `NEXT_PUBLIC_GA_ID` | Variable | Enables GA4 analytics (`G-...`) with IP anonymization |

When neither `NEXT_PUBLIC_WEB3FORMS_KEY` nor `NEXT_PUBLIC_FORM_ENDPOINT` is configured, enquiry forms gracefully fall back to launching the visitor’s email app alongside **Open in Gmail** and **Copy enquiry details** buttons so enquiries are never lost.

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which runs TypeScript checks, ESLint, builds the static export into `./out`, and publishes to GitHub Pages.
