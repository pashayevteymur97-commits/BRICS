# Project page standard

Approved by the owner on 28 Dec 2026 with QRAF 116. New projects follow it.

## Page, top to bottom

1. Main picture with the category and the project name. No description on the picture.
2. Facts: location, area, year, category, interior style (`style`). No scope of work.
3. Description under the label "Описание" (same look as the fact labels), 16 px, formal tone: about the style and the project as a whole, one or two short paragraphs. No history or slogans, and no project name in the text.
4. Plan, animated in a loop: before, demolition, new walls, after. If nothing is taken down, set `noDemolition: true` and leave that stage out of the SVG. The plan stands alone in the middle: no room list and no room numbers. Turn a tall plan a quarter so that it lies wide.
   Two floors: the plan is drawn as a volume, with its own stage names (`stages`); see `admitt`.
5. If there are photos from before the works: four of them, small, in one row above the plan (`beforePhotos`). They do not open. No before/after slider. Blur shop signs, people and number plates.
6. Gallery ordered by room: portrait pictures two in a row, landscape ones across the full width. Give each room an even number of portrait pictures so that rows stay full. Ask whether to keep similar angles.

## Rules

- The project name is short and the same in Azerbaijani, English and Russian.
- Pictures in overviews are darkened and return to their original look under the cursor. On phones they always look original.
- Photos in frames on shelves and desks: ask whether they are stock pictures. Blur them if they show the client's family.
- No visible captions on pictures. Alt texts stay in the code for search engines and screen readers.
- No sketch section.
- Renders are labelled "3D visualisation" above the gallery (`renders: true`).
- Never publish the client's name, the exact address, staff names or dimensions from the drawings.
- Show a preview first. Merge into `main` only after the owner approves.

## What to ask for

- Name, location, area, year.
- Renders in full size.
- PDF from AutoCAD, vector, all sheets in one scale: existing plan, demolition, new walls, masonry, furniture plan with room numbers and areas.

## Adding a project

1. Pictures go to `public/images/projects/<slug>/01.jpg, 02.jpg, ...` (2000 px wide), the plan to `plan.svg` in the same folder.
   When the pictures of a published project are replaced or reordered, give the files new names (as in `yasam-242/r01.jpg`): old names stay in the image cache.
2. Add the entry to `data/projects.ts`; copy QRAF 116 as the pattern.
3. Run `node scripts/generate-image-data.mjs`, `npm run typecheck`, `npx eslint .`.

## Plan animation

`scripts/plan/` holds the scripts that made the QRAF 116 plan. They are a pattern, not a finished tool: file paths, layer names, colours and coordinates belong to that drawing.

Walls are compared as shapes: finished minus existing gives the new walls, existing minus finished gives the removed ones. The masonry plan must match the finished plan exactly. All timings are in the SVG itself, 21.4 s per loop, and also drive the four labels in `components/PlanDrawing.tsx`.
