# Weaveguys

Website for Weaveguys, a web design and development studio. Home, services and work pages, a short inquiry form, and client accounts with Google sign-in, card payments and monthly hosting. Built around a 3D ribbon woven from 112 threads.

## Run it

There is no build step. Serve the folder with any static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. An internet connection is needed, because GSAP and three.js load from jsDelivr.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Page structure and most of the copy |
| `content.js` | Site settings, services, demo projects, FAQ and demo artwork |
| `site.css` | Styles, including the light and dark palettes |
| `site.js` | Page switching, scroll motion, theme toggle and the form |
| `weave.js` | The 3D ribbon and the flat weave patterns |
| `account.js` | Sign-in, the client account and the studio view |
| `supabase/` | Database rules and the payment functions |
| `fonts/` | Mona Sans and Geist Mono, with their licenses |

## Before launch

- Set `email` and `formEndpoint` at the top of `content.js`. Until `formEndpoint` is set, the form checks the answers and offers a copy, but sends nothing.
- Follow [ACCOUNTS.md](ACCOUNTS.md) to open accounts and payments. Until then the site says accounts aren't open and shows a sample.
- Replace the demo projects. Halden, Fieldnote, Northlight and Tidewater are fictional.
- Have the privacy, terms, cookie and accessibility pages reviewed. They are drafts.
- Check that the FAQ and Services copy matches how the studio works.
