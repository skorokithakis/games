# games

A landing page at [games.stavros.io](https://games.stavros.io) linking to my browser games.

It is static: plain HTML, CSS and JavaScript, with no build step. GitHub Pages serves it from the root of `main` in this repo, and the `CNAME` file sets the domain.

## Run locally

Open `index.html` directly in a browser, or serve the directory:

```
python3 -m http.server
```

Then visit <http://localhost:8000>.

Opening `index.html` directly from disk works, but browsers block the local font there, so it falls back to the system font; use the local server to see the real look.

## Install as an app

`manifest.webmanifest` makes the site installable, and names it "Games". The three PNG icons were generated once from the artwork in `favicon.svg` with ImageMagick. The maskable one has a full-bleed green square background and a smaller die, because launchers crop maskable icons to their own shape and only the middle 80% is guaranteed to survive.

`install.js` adds an install card above the bottom of the page. Browsers that offer an install prompt (Chrome, Edge, Samsung Internet) show it with an Install button; iOS Safari shows the same card with Add to Home Screen instructions instead. Dismissing the card stores `games-install-dismissed` in localStorage, and the card is never shown again. When the site is launched from the home screen, links to other sites open in a new browsing context (usually the full browser), so games do not open inside the app window with a browser bar, and the install card is not shown at all.

## Add a game

Add one line to the `GAMES` array in `games.js`:

```js
{ slug: "example", name: "Example", url: "https://example.stavros.io", icon: "https://example.stavros.io/icon.svg", repo: "https://github.com/skorokithakis/example", description: "One line about the game.", colour: "#a0dcb0" },
```

- `slug` is unused today. It is reserved for when each game lives at `games.stavros.io/<slug>`.
- `name` is the card title, and the link that opens the game.
- `url` is where the game lives.
- `icon` is the game's icon, linked from the game's own live site. This repo keeps no copies.
- `repo` is the source repository, linked from the card.
- `description` is the one-line blurb under the name.
- `colour` is the pastel colour of the card's top band. Card text stays dark, so any pastel works.

The link preview image, `og-image.jpg`, is a screenshot of the page at 1200x630. It does not update itself: after you add a game, take the screenshot again and replace the file.

## Later: games at games.stavros.io/<slug>

Not done yet. Each game currently lives on its own subdomain. Eventually each will live at `games.stavros.io/<slug>`, so they share one origin and one URL space.

Preferred approach: a GitHub Actions workflow in this repo checks out each game repo, copies Quarto and Just One as-is into `dist/<slug>/`, builds So Clover with Vite `base` set to `/soclover/` and `VITE_POCKETBASE_URL`, copies its output into `dist/soclover/`, copies the landing page into `dist/`, and deploys `dist/` to Pages. Game repos stay independent; their pushes trigger this repo with `repository_dispatch`, or the workflow rebuilds on a schedule. The `url` fields in `games.js` change to `/<slug>/`.

Alternative: Cloudflare path routing that proxies `/<slug>/*` to the existing subdomains. Less build work, but `games.stavros.io` is on GitHub Pages, so it would have to move behind Cloudflare.

So Clover is not the hard part. Its backend is a shared PocketBase instance at an absolute URL set at build time, so it stays where it is. The work is the Vite base path, a build step in the combined deploy, and making PocketBase accept requests from the `games.stavros.io` origin.

Traps for all games, since one shared origin means:

- localStorage keys can collide between games.
- Data saved on the old subdomains (e.g. So Clover rooms) does not carry over.
- Web manifests need `scope` and `start_url` updated (Quarto's `manifest.webmanifest`, Just One's `manifest.json`).
- Asset paths must be relative.
- The old subdomains need redirects to the new paths.
- Icon URLs in `games.js` must change.
