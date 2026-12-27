# Weaveguys

Website for Weaveguys, a web design and development studio. Six pages, four demo project pages, an FAQ, a project inquiry form and draft legal pages, built around a 3D ribbon woven from 112 threads.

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
| `fonts/` | Mona Sans and Geist Mono, with their licenses |

## Before launch

- Set `email`, `social` and `formEndpoint` at the top of `content.js`. Until `formEndpoint` is set, the form checks the answers and offers a copy, but sends nothing.
- Replace the demo projects. Halden, Fieldnote, Northlight and Tidewater are fictional.
- Have the privacy, terms, cookie and accessibility pages reviewed. They are drafts.
- Check that the FAQ, Process and Services copy matches how the studio works.
