# Sycamore Grove Park & Ramona Hall Master Plan: website

A single scrolling page plus one photo-album page, in plain HTML, CSS and JavaScript. It uses no framework and no build step, so it deploys like the other master plan sites (GitHub, then Vercel or any static host).

## Files

| File | What it does |
|---|---|
| `index.html` | The page, in order: opening, The Park, The Plan (timeline), the three phases and final output with the team, Get Involved, FAQ, Project Materials, footer |
| `album-park.html` | The park photos as a page. On the main page the photos open in a window instead; this page is only for browsers without JavaScript |
| `style.css` | All styles. Colors, type and spacing are set once at the top under "Tokens" |
| `main.js` | Menu, language switch, map Current/Past switch, photo window, timeline layout, forms |
| `translations.js` | Spanish, Cantonese (Traditional Chinese) and Mandarin (Simplified Chinese) for every piece of text, including map labels and photo descriptions |
| `Images/` | Web-sized photos (Rio Asch Phoenix), album photos in `Images/album/`, and the team's park maps (`map-current-*`, `map-1931-*`) |
| `Logo/rap-logo.svg` | LA Rec & Parks logo. The pages use an inline copy so it can turn white on black |
| `Fonts/`, `Documents/` | Empty for now |

## Design rules (from the team's comments)

- Only cream (RAP Sand) and black backgrounds.
- One screen per section on laptops and desktops. The page snaps from section to section. On phones it scrolls normally.
- One or two graphic moves per screen. The opening is one sentence, one photo and the Save the Date stamp.
- Photos live in a window that opens over the page (drag it by its top bar; arrows or arrow keys move between photos). Each photo has a short caption.
- The map is the team's aerial, cropped to a circle, with a Current and a Past (1931) view.
- RAP colors; the timeline uses tints of RAP Green, Light Orange, Dark Orange, Blue, plus Ru's purple. The map uses the red from the team's map drawings.
- Accessible: every control works by keyboard and touch, and motion respects "reduce motion".

## Updating

- **Moving a deadline on the timeline:** each item in `#timeline` carries its date (`data-at`, or `data-from` and `data-to`, as `YYYY-MM-DD`). Change that date and the bar or marker moves, and its date label rewrites itself in every language. `data-precision` sets how the date reads: `day`, `month` or `season` ("Spring 2027"). The "Today" line places itself from the current date, so it never needs updating. On phones the same chart scrolls sideways.
- **New map from the team:** export the Current and Past artboards as square JPGs (no labels) and save them as `Images/map-current-1400.jpg` / `-800.jpg` and `Images/map-1931-1400.jpg` / `-800.jpg`. The red outline and buildings are drawn in `index.html` (the `map__lines` SVGs, in the PDF's 1728 x 1728 frame). Numbers and place names are text placed by `--x` / `--y` (percent across and down the map); change the name in `index.html` and in `translations.js`.
- **Photos:** add `park-21.jpg` (1200 px wide) and `park-21-600.jpg` to `Images/album`, add a caption `a_park_21` to each language in `translations.js` (English goes in the `EN` block), and raise `count` in `ALBUMS` in `main.js`. Add the same photo to `album-park.html`.
- **New document:** add a row to the table in `#materials`, newest first (there's a commented example), and put the file in `/Documents`. Delete the "Documents will be posted here" row once the first document is added.
- **Text changes:** change the English in `index.html` and the matching key in `translations.js` for each language.
- **Publishing a change:** the CSS and JS links end in `?v=4`. Raise the number in both HTML files whenever `style.css`, `main.js` or `translations.js` change, so browsers fetch the new files instead of reusing saved ones.

## Before launch

1. Delete the blocks marked `DRAFT ONLY` in `index.html`: the review-notes dialog with its floating button, and the link in the menu.
2. Add the CircularXX `.woff2` files to `/Fonts`, uncomment the `@font-face` rules at the top of `style.css`, and remove the Google Fonts lines from both HTML files.
3. Set `FORM_ENDPOINT` in `main.js` to the Google Apps Script URL RAP uses for the sister sites. `SITE_ID` is already `sgv`. Until then, the forms send nothing.
4. Add the Google Analytics tag if RAP confirms (see the comment in `<head>`).
5. Add the location of Public Gathering #1; fill in the channelization year on the Past map (item 6) and confirm the Ramona Parlour year (item 1).
6. Have a City translator review `translations.js`.
