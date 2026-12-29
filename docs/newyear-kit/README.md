# Axon ADHD New Year layer for the Next.js site

New Year for axonadhd.com, built on the same setup as the Christmas layer: Axon's own illustrated
New Year design (the New Year Kit), plugged into the existing `SeasonalLayer`. It contains no Scout
code or art.

**Do not change `SeasonalLayer.tsx` or the `data-axon` hooks.** New Year uses them exactly as
Christmas does.

## Install (3 steps)

1. Copy the two files from `files/` into `public/images/seasonal/`, next to the Christmas files:

   ```
   public/images/seasonal/axon-newyear.min.js
   public/images/seasonal/axon-newyear.min.css
   ```

2. Replace the inline seasonal `<script>` in `<head>` (the one that sets `window.__axonSeason`) with
   the contents of `files/seasonal-loader.html`. It is one `<script>` tag.

   The new loader picks the season by the visitor's local date:

   | Dates | Season | Files |
   | --- | --- | --- |
   | Dec 1 – Dec 26 | Christmas | `axon-christmas.min.{css,js}?v=11` |
   | Dec 27 – Jan 7 | New Year | `axon-newyear.min.{css,js}?v=1` |
   | Any other date | Nothing loads | |

   For checking on any date: `?season=christmas`, `?season=newyear`, `?season=off`.

   Christmas is unchanged, apart from now ending on Dec 26 instead of Dec 31. The Christmas pre-paint
   CSS (the hat and first snow) is copied into this loader exactly as it is live. The Christmas
   version is already `v=11`, matching the Christmas handover.

3. Deploy, then open `/?season=newyear`.

To change dates later, edit `from` / `to` in the `SEASONS` list in `source/nextjs/loader/loader.js`
and rebuild. Bump `v` whenever you replace a season's files.

### Optional: a New Year offer
The greeting card shows an offer **only** when the page supplies approved terms. There is no
default offer. To add one, put this before the loader script:

```html
<script>window.AXON_NY_CONFIG = { offer: {
  amount: '$50 off', product: 'your comprehensive evaluation',
  href: '/comprehensive-adhd-assessment/', cta: 'See the offer',
  endsAt: '2027-01-08T04:59:59Z', timeZone: 'America/New_York'
} };</script>
```

The offer disappears by itself after `endsAt`.

## Contract with the site

Same as Christmas:

- The JS defines `window.AxonSeasonal = { start, destroy, refresh }` and does not start itself.
- `SeasonalLayer` calls `start()` after hydration and `destroy()` on route change.
- `destroy()` removes every element, class, listener and timer it added, including any card or toast
  still on screen. A second `start()` call does nothing.
- It reads the `data-axon` hooks. If one is missing, it falls back to the section's `aria-labelledby`
  id, so a missing hook only drops that one decoration.
- The loader paints a party hat on the logo before the page renders. The layer's hat replaces it in
  the same spot, so nothing jumps.

## What it adds

| Where | Decoration |
| --- | --- |
| Header | Gold sparkles along the top banner; party hat on the brain logo (tips on hover) |
| Hero | The year in gold foil balloons tied to a gift, under the review row, with a countdown to the visitor's own midnight (December only). The video stays clear. |
| Symptoms, Trust, FAQ | Party streamers in the top corners; soft confetti in the margins |
| Pricing | Gold star bunting; foil ribbons and small party charms on the plan cards |
| Services, Why Axon, Latest Blogs | Confetti floor with party hats and poppers |
| Journey | A fuse in the left gutter that burns down as you scroll |
| Testimonials | Star bunting (1200px and wider) |
| "You're not broken" banner | Turns to midnight as it scrolls in: stars, a lit skyline under the buttons, small fireworks beside the copy. Clicking the sky launches one more. |
| Contact form | A night owl in a party hat peeking over the card; it covers its eyes while someone types |
| Footer | A city skyline with a clock tower; faint stars |
| Section headings | A small gold sparkle line above six headings |
| Pointer | A precise dot at the pointer tip plus a small gold sparkle that follows it. Mouse and trackpad only; text fields and the chat widget keep the normal cursor; off in Calm mode |

### Midnight and the first visit of the year
- **At midnight** (the visitor's own clock), for anyone on the page: the countdown bows out, the 6
  balloon floats away and a 7 inflates, confetti fires from the screen corners, and the greeting card
  appears.
- **First visit from Jan 1 to Jan 7:** the same confetti and greeting card, once per visitor per year
  (`localStorage` key `axon-ny-greeted-<year>`).
- **The greeting card** is not a modal. It never takes focus, closes with × or Esc, and is announced
  politely to screen readers.
  - Desktop: it sits bottom-right above the chat button, and moves up if it would touch any copy,
    badge or button.
  - Phones: it sits at the bottom.

### Star hunt
Five gold stars hang around the page: Symptoms, the featured plan, the dark banner, Latest Blogs and
FAQ.

- Each star found moves the footer clock on a minute from 11:55.
- The fifth strikes midnight, sets off fireworks over the footer and shows a short toast.
- Progress is kept for the browser session (`sessionStorage` key `axon-ny-stars`).

### Calm mode
A "Calm mode" switch sits bottom-left. It pauses every animation and keeps the still art.

- It starts on for visitors with *reduce motion* set.
- It remembers the visitor's choice (`localStorage` key `axon-ny-calm`).
- It steps aside while the footer's bottom bar is in view.

### Copy stays clear
The homepage reflows with screen height as well as width. So after layout, and again on resize, the
layer measures the real text and buttons, and:

- fits the year balloons to the room under the review row, or hides them on short screens;
- lowers the banner's skyline to the room under its buttons;
- hides any star that would land on copy.

Brand buttons are never restyled.

## Checked

Tested on a copy of the live homepage with these files and this loader in place:

- **Overlap:** no decoration overlaps text or buttons at 1440×900, 1440×800, 1366×768, 1280×800,
  1024×768, 768×1024 or 390×844.
- **Scrolling:** no horizontal scroll at any of those sizes.
- **Buttons:** all 48 header, hero, footer and form CTAs stay clickable across their full width.
- **Errors:** no JavaScript errors.
- **Midnight:** with the clock set to 23:59:52 on Dec 31, the countdown runs out, the balloons
  change to 2027, and the greeting appears.
- **Jan 2:** the greeting appears, and with a sample offer it clears the copy at 1025–1440px.
- **Hunt:** 5 of 5 stars found, the clock strikes midnight, and the toast shows.
- **Calm mode:** stops all animation. Reduced motion starts in calm mode, with no custom cursor.
- **Stop and restart:** `destroy()` leaves nothing behind, and `start()` works again after it.
- **Loader dates:** checked at Nov 30, Dec 1, Dec 26/27, Dec 31, Jan 1, Jan 7 and Jan 8, plus each
  `?season=` override. `?season=christmas` still loads Christmas.

Sizes: JS 58 KB (21 KB gzipped), CSS 33 KB (8 KB gzipped), loader 4 KB.

## Rebuilding from source

`source/` holds the adapter (`nextjs/src`), the loader source (`nextjs/loader`) and the New Year Kit
it is built from. From the `source/` folder:

```
npm install
npm run build:nextjs      # writes nextjs/dist/axon-newyear.min.{js,css} and seasonal-loader.html
```

Placements live in `nextjs/src/axon-newyear.js` (the `mount` map) and `nextjs/src/axon-newyear.css`.
If a homepage section's markup changes, update its selector there.

## How it is installed on this site

- Files: `public/images/seasonal/axon-newyear.min.{js,css}` (copied unchanged from the kit's `files/` folder).
- Loader: `src/components/seasonal/SeasonalHead.tsx`, New Year only (the Christmas season was removed). Dates are `FROM`/`TO` there;
  raise `VERSION` after replacing the files. Preview with `?season=newyear`, hide with `?season=off`.
- Where decorations go: `src/components/seasonal/hooks.ts` (the `data-axon` hooks) and the kit's own section selectors.

## Changes made for this site (`source-changes.patch`)

The kit as delivered froze the page for about 2 seconds while it started (measured: `start()` 1.8–2.1s on a fast desktop,
longer on phones), because it read each element's layout while it was adding decorations. The patch, the same one used for the
Christmas kit, changes when things are added, not how they look:

- what is on screen is added at once, the rest in small idle steps, nearest first (`start()` now about 0.1–0.2s);
- pages Next.js keeps hidden in the document are skipped;
- when the last piece is in, the adapter checks once more that nothing touches the copy.

To rebuild: in a copy of the package's `source/` folder run `patch -p0 < source-changes.patch`, then `npm install && npm run build:nextjs`,
copy `nextjs/dist/axon-newyear.min.{js,css}` to `public/images/seasonal/` and raise `VERSION` in `SeasonalHead.tsx`.
(The package's `seasonal-loader.html` is not used: the loader is `SeasonalHead.tsx`.)
