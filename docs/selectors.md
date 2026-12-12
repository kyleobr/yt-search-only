# Where the selectors came from

Everything the script hides is listed here with the container I actually picked
in DevTools. Last checked **2026-12-12**, desktop layout, signed out, Chrome.

| group | selector | hides |
|---|---|---|
| `homeFeed` | `ytd-browse[page-subtype="home"] ytd-rich-grid-renderer` | the whole recommendation grid on the home page |
| `homeFeed` | `ytd-browse[page-subtype="home"] ytd-rich-section-renderer` | the "Breaking news / Mixes / Shorts" style shelves between rows |
| `shorts` | `ytd-reel-shelf-renderer` | the Shorts shelf (it moves around; this tag is the same everywhere I have seen it) |
| `shorts` | `ytd-rich-shelf-renderer[is-shorts]` | the newer Shorts shelf, which uses the same tag as normal shelves and is only distinguishable by this attribute |
| `shorts` | `ytd-guide-entry-renderer:has(a[title="Shorts"])` | the Shorts entry in the expanded left nav |
| `shorts` | `ytd-mini-guide-entry-renderer:has(a[title="Shorts"])` | the same entry when the nav is collapsed to icons |
| `watchSidebar` | `ytd-watch-flexy #secondary` | "Up next" and everything under it on a watch page |
| `endScreen` | `.ytp-ce-element`, `.ytp-endscreen-content`, `.ytp-suggestion-set` | cards over the last seconds of a video, and the grid after it ends |
| `comments` | `ytd-comments#comments` | the comment section |
| `chipBar` | `ytd-feed-filter-chip-bar-renderer` | the row of category chips above the feed |

## When something starts leaking through

YouTube renames these without notice. The reliable way to re-find a container:

1. Right click the thing that should be gone → Inspect.
2. Walk up the tree until the tag name starts with `ytd-` (or the class starts
   with `ytp-` inside the player). That node, not the inner one, is what you
   hide; hiding an inner node usually leaves the gap behind.
3. Copy the outer tag plus one stable attribute if there is one. Prefer
   attributes like `is-shorts` or `page-subtype` over generated ids.
4. Add it under the matching key in `RULES` in the userscript, bump `@version`,
   reload.

`:has()` is used for the two nav entries because the entry tag itself carries no
marker for "this one is Shorts" — the only signal is the title of the link inside
it. Any Chromium since 105 understands it; Firefox has had it since 121, which is
why this file is not written twice.
