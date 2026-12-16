# Christmas theme

`public/images/seasonal/axon-christmas.min.{js,css}` are built from the "axon-christmas-nextjs" package with `source-changes.patch` applied.
The patch changes when things are added, not how they look: what is on screen first and the rest in small steps (the page never freezes),
and only to the page being shown.

To rebuild, in a copy of the package's `source/` folder:

    patch -p0 < source-changes.patch
    npm install && npm run build:nextjs

Copy `nextjs/dist/*` to `public/images/seasonal/` and raise `VERSION` in `src/components/seasonal/SeasonalHead.tsx`.
Where decorations go: `src/components/seasonal/hooks.ts`. Dates (December 1–31): `SeasonalHead.tsx`.
