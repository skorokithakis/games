# games

A landing page at [games.stavros.io](https://games.stavros.io) linking to my browser games.

It is static: plain HTML, CSS and JavaScript, with no build step for the landing page itself. A GitHub Actions workflow builds the whole site, games included, and deploys it to Pages. The custom domain is set in the Pages settings. The workflow does not publish the `CNAME` file, so the file only records the domain.

## Run locally

Open `index.html` directly in a browser, or serve the directory:

```
python3 -m http.server
```

Then visit <http://localhost:8000>.

Opening `index.html` directly from disk works, but browsers block the local font there, so it falls back to the system font; use the local server to see the real look.

The games are built from their own repos, so they are not here. Clicking a game, or its icon, gives a 404 locally. That is expected.

## Deploy

`.github/workflows/deploy.yml` builds and deploys the site. Pages must be set to deploy from GitHub Actions, under Settings > Pages > Build and deployment > Source.

The workflow runs on a push to `main`, on a manual `workflow_dispatch`, and on a `repository_dispatch`. Each game repo sends that event on a push, using a fine-grained token stored as the `GAMES_DISPATCH_TOKEN` secret in that repo.

It checks out this repo and the three game repos. It copies Quarto and Just One as they are into `dist/<slug>/`. It builds So Clover with Vite and copies the output to `dist/soclover/`. It copies the landing page into `dist/`, then uploads `dist/` to Pages.

So Clover needs its PocketBase URL at build time. It comes from the repository variable `VITE_POCKETBASE_URL`, under Settings > Secrets and variables > Actions > Variables. The workflow fails if the variable is empty or not an `https://` URL, and it does not echo the value.

The old subdomains stay live for now.

## Install as an app

`manifest.webmanifest` makes the site installable, and names it "Games". The three PNG icons were generated once from the artwork in `favicon.svg` with ImageMagick. The maskable one has a full-bleed green square background and a smaller die, because launchers crop maskable icons to their own shape and only the middle 80% is guaranteed to survive.

`install.js` adds an install card above the bottom of the page. Browsers that offer an install prompt (Chrome, Edge, Samsung Internet) show it with an Install button; iOS Safari shows the same card with Add to Home Screen instructions instead. Dismissing the card stores `games-install-dismissed` in localStorage, and the card is never shown again. Games share the site's origin, so they open inside the installed app. Links to other sites, such as the repo links, open in a new browsing context (usually the full browser), so they do not open with a browser bar inside the app window. The install card is not shown at all in the installed app.

## Add a game

Add one line to the `GAMES` array in `games.js`:

```js
{ slug: "example", name: "Example", url: "/example/", icon: "/example/icon.svg", repo: "https://github.com/skorokithakis/example", description: "One line about the game.", colour: "#a0dcb0" },
```

- `slug` is the game's directory: it lives at `games.stavros.io/<slug>/`.
- `name` is the card title, and the link that opens the game.
- `url` is the path to the game, `/<slug>/`.
- `icon` is the game's icon, `/<slug>/<icon file>`. This repo keeps no copies; the deploy copies the file from the game repo.
- `repo` is the source repository, linked from the card.
- `description` is the one-line blurb under the name.
- `colour` is the pastel colour of the card's top band. Card text stays dark, so any pastel works.

The game also needs a step in `.github/workflows/deploy.yml`, next to the other games. Add a checkout of its repo, then copy it into `dist/<slug>/`. So Clover builds first and copies its `dist/`; the others are copied as-is.

All games share one origin, so a new game must:

- use only relative URLs for its assets, manifest `start_url` and `scope`, and any links it builds, because it runs under `/<slug>/`;
- give its localStorage keys a prefix (as `quarto.`, `justone-` and `soclover.` do), because all games share one localStorage.

The link preview image, `og-image.jpg`, is a screenshot of the page at 1200x630. It does not update itself: after you add a game, take the screenshot again and replace the file. Hide the install card first. The tagline wraps to two lines, so at 1200x630 the footer falls off the bottom; take the screenshot at 1300x683 and scale it down to 1200x630 to keep the footer in.
