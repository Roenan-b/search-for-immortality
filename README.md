# The Search for Immortality: From Gilgamesh to Digital Salvation

A single-page scrolling site for the PAH 160D2 Applied Project (University of Arizona, Fall 2026). It is plain HTML, CSS, and JavaScript with no build step and no dependencies.

```
index.html          all site copy and structure (edit this)
css/style.css       layout, palette, motion
js/main.js          optional enhancements (pinned Act I, timeline, progress bar, scroll-linked drawing)
assets/img/         images (WebP and JPEG) plus CREDITS.md
```

## Run locally

From this folder, start any static server:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly from disk also works.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository (the `main` branch, with `index.html` at the root).
2. On GitHub, open the repository and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/ (root)`, then click **Save**.
5. Wait a minute or two, then refresh the Pages settings. The live URL appears at the top (`https://<username>.github.io/<repo>/`).

GitHub Pages is free for public repositories. A private repository needs a paid GitHub plan.

All paths in the site are relative, so it works at a `/<repo>/` subpath without changes.

## Edit content

All copy lives in `index.html`. Each section begins with a comment banner such as `<!-- ============ 5. ACT II: TRANSHUMANISM ============ -->`.

- **Your writing slots:** search for `ROE WRITES`. Replace the whole `<div class="roe-writes" ...>...</div>` block with your own `<p>...</p>`.
- **TODO slots:** search for `TODO`. These are facts the build could not supply without inventing them (for example, the textbook definitions).
- **Citations:** `<a class="cite" href="#ref-george">(George, 1999)</a>`. The `href` must match an `id` in the References list.
- **Adding a reference:** add an `<li id="ref-yourkey">` to the References list, keeping it alphabetical.
- **Digital immortality marker:** in the copy problem section, add the class `is-digital` to the Cave panel you choose (for example `class="cave-panel is-candidate is-digital"`).
- **No em dashes** anywhere in site copy.

## Swap an image

1. Save the new image into `assets/img/` as both `name.webp` and `name.jpg`. Keep the long edge at or under 1200 px.
2. In `index.html`, update the `<source srcset>`, the `<img src>`, the `width` and `height` attributes (the real pixel size, which prevents layout shift), the `alt` text, and the `<figcaption>` credit.
3. Add a row to `assets/img/CREDITS.md` with the source URL and license. Only use public domain or openly licensed images, and check the license on the image's own page.

Quick conversion with Python and Pillow:

```sh
python3 -c "from PIL import Image; im=Image.open('in.jpg').convert('RGB'); im.thumbnail((1200,1200)); im.save('assets/img/name.webp',quality=72); im.save('assets/img/name.jpg',quality=78,optimize=True,progressive=True); print(im.size)"
```

## Accessibility and motion

- Everything is readable with JavaScript disabled. The pinned and horizontal layouts only switch on when JS runs, and the copy/move toggle is driven by CSS radio buttons.
- `prefers-reduced-motion: reduce` turns off the tablet transformation, the horizontal timeline, scroll reveals, line drawing, and the packet animation. All content shows in its final state.
- Screens under 900 px get a stacked Act I and a vertical timeline.
