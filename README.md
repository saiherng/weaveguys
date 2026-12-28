# Weaveguys

Website for Weaveguys, a web design and development studio: services, demo work, an inquiry form, and client accounts with Google sign-in, card payments and monthly hosting. Built with Next.js (App Router), React and TypeScript, around a 3D ribbon woven from 112 threads.

## Run it

Needs Node 22 or newer.

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # static site in out/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/` | One folder per page, plus the layout, styles and fonts |
| `components/` | Header, footer, headings, cards, form, ribbon canvas |
| `components/account/` | Client account and studio view |
| `lib/site.ts` | Settings: address, email, form endpoint, account keys |
| `lib/services.ts`, `projects.ts`, `faq.ts` | Site content |
| `lib/ribbon.ts`, `poses.ts`, `patterns.ts` | The 3D ribbon, where it sits, and its weaves |
| `supabase/` | Database rules and the payment functions |

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/static.yml`). The site is exported as static files, so features that need a Next.js server, such as API routes and server actions, are not available. Server work happens in Supabase functions. The site is served from `/weaveguys`, which the workflow passes to the build as `NEXT_PUBLIC_BASE_PATH`.

## Before launch

- Set `email` and `formEndpoint` in `lib/site.ts`. Until `formEndpoint` is set, the form checks the answers and offers a copy, but sends nothing.
- Follow [ACCOUNTS.md](ACCOUNTS.md) to open accounts and payments. Until then the site says accounts aren't open and shows a sample.
- Replace the demo projects. Halden, Fieldnote, Northlight and Tidewater are fictional.
- Have the privacy, terms, cookie and accessibility pages reviewed. They are drafts.
- Check that the FAQ and services copy matches how the studio works.
