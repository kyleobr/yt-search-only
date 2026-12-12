# yt-search-only

One userscript that tries to turn YouTube back into a search box.

I do not have a problem with YouTube. I have a problem with opening it to check a
single `ffmpeg` flag and coming back forty minutes later with three documentaries
in the queue and no memory of the flag. The search box is the only part of the
page I actually need, so everything that is not a result of something I typed
myself is hidden.

## Install

1. Tampermonkey (or Violentmonkey) in a Chromium-based browser.
2. Open `yt-search-only.user.js`, hit **Raw**, confirm the install.
3. Reload youtube.com.

No build step, no dependencies, one file. It runs at `document-start` and only
injects a stylesheet — there is no network code in it and no `@grant`
permissions.

## What it hides

- the recommendation grid on the home page (and the shelves between rows)
- Shorts, both the shelf and the entry in the left nav
- the category chip bar above the feed
- on a watch page: the whole "Up next" sidebar, plus the end-screen cards
- comments

What is left: the masthead with the search box, search results, the
subscriptions feed, a watch page with the player and its description. The home
page becomes a mostly empty page — that is the intended result, not a bug.

## The toggle

`Ctrl+Alt+H` disables the sheet for the rest of the tab (the state lives in
`sessionStorage`, so a reload puts it back on). I need this maybe twice a week,
when someone sends a link to a channel and I want to see what else is on it.
There is a `console.info` on every toggle so it is obvious which way it went.

## Editing what it hides

The script is written so that the only thing to edit is the `HIDE` map at the
top. Turn a key off, reload, that surface comes back. If a *new* surface needs
hiding, add the selector to `RULES` — the CSS is generated from those two maps,
so there is no second copy of the rules anywhere.

Where each selector came from, and how to re-find one after YouTube moves a
container: [docs/selectors.md](docs/selectors.md).

## When it breaks

It will break, because the class and tag names are not an API. The usual symptom
is one shelf coming back on the home page while the rest stays hidden. In practice
a selector goes stale a few times a year, and fixing it is a one-line change in
`RULES` plus a version bump.

## What it does not do

- **It does not block ads.** That is a different job with a different set of
  breakages; use a proper blocker.
- **It does not touch the mobile app or `m.youtube.com`.** The script matches
  the desktop site only, and the mobile layout uses different containers.
- **It does not remove the recommendation algorithm.** Search results still
  contain whatever it thinks is relevant, and a watch page still autoplays the
  next thing if autoplay is on.
- **It is not an extension.** An extension means a store listing, a review
  queue and a permission prompt for what is one stylesheet. A userscript is one
  file I can edit in place.
- **It has no options UI.** Two maps at the top of the file are the options UI.

## Tested on

Chrome on Windows, Tampermonkey 5.x, desktop layout, signed in and signed out.
Firefox is untested but should behave — the only modern CSS used is `:has()`
(121+), and nothing here depends on Chromium-specific script APIs.

## License

MIT
