# Sycamore Grove Park & Ramona Hall Master Plan: website

A single scrolling page plus two photo-album pages, in plain HTML, CSS and JavaScript. It uses no framework and no build step, so it deploys like the other master plan sites (GitHub, then Vercel or any static host).

## Files

| File | What it does |
|---|---|
| `index.html` | The page, in order: opening, values, The Park, The Plan, Get Involved, The Team, FAQ, Project Materials, footer |
| `album-park.html`, `album-past.html` | The photo albums as pages. On the main page the photos open in a window instead; these pages are for browsers without JavaScript |
| `style.css` | All styles. Colors, type and spacing are set once at the top under "Tokens" |
| `main.js` | Menu, language switch, value notes, Save the Date switch, map views, photo window, phase diagram, email list, entrance motion and its switch, help for very sensitive scroll wheels |
| `translations.js` | Spanish, Cantonese (Traditional Chinese) and Mandarin (Simplified Chinese) for every piece of text, including map labels, notes and photo captions |
| `Images/` | Photos by Rio Asch Phoenix (the opening photo is `hero-grove-*`; the small value photos are grayscale crops in `Images/values`), historic photos (`Images/album/past-*`, `imm-*`), the team's park maps (`map-current-*`, `map-1931-*`) and the Time Immemorial photo |
| `Logo/rap-logo.svg` | LA Rec & Parks logo. The pages use an inline copy so it can turn white on black |
| `Images/rposd-logo-240.png` | The funder's logo (LA County Regional Park and Open Space District), in the footer |
| `Fonts/`, `Documents/` | Empty for now |

## Design rules (from the team's comments)

- Only cream (RAP Sand) and black backgrounds, alternating section by section.
- One screen per section on laptops and desktops. The page snaps from section to section. On phones it scrolls normally.
- The opening is "Master Plan" in two languages over the park's name, set large, with the photo below and Save the Date over its corner (chosen language only). Text never sits on the photo.
- The values section opens with one large line that alternates between the chosen language and Spanish (English when Spanish or Chinese is chosen); with motion off, both lines show. A short rule leads down to the values sentence.
- The values section is one centered sentence. Each value has a small park photo; words and photos stay gray until pointed at, focused or tapped, then take their color and open a short note in their own shape.
- Save the Date is red, like the public gatherings everywhere else, and switches between English and Spanish (or Chinese, when chosen) every 5 seconds; it pauses while pointed at or focused.
- Each map view has its own list and photo album. Photos open in a window on the page (drag it by its top bar; arrows or arrow keys move between photos).
- The Plan is four phases. The phase happening today opens first.
- RAP colors; the timeline tints (green, peach, coral, plum, blue) mark the values and the kinds of events. The map uses the red from the team's map drawings.
- Accessible: every control works by keyboard and touch. Motion follows the device's "reduce motion" setting, and the "Reduce motion" switch (menu and footer) turns it off and stops Save the Date from switching. Animated titles are read whole by screen readers.

## Updating

- **Phases (The Plan):** each phase circle carries the dates it covers (`data-from`, `data-to`, as `YYYY-MM-DD`); the one that includes today opens first. Each panel's dates (`class="season" data-at="..."`) are written out as seasons ("Fall 2026") in every language. Items are `<li class="it it--KIND">`; KIND sets the icon and color (`gather`, `meeting`, `doc`, `final`, `sessions`, `survey`, `review`). Give an item `data-note="key"` and a note in `translations.js` to show more on hover.
- **Opening text:** `hero_kicker` and `hero_title` in `translations.js`; the large line in the values section is `hero_line`. English is in `index.html` and, for second-language lines on other-language pages, in the `EN` block.
- **DRAFT mark on The Park:** delete the `<span class="draft-mark">` in `index.html` once the text is approved.
- **The Plan's timeline slider:** each phase button has `data-start` and `data-end` (its dates); the slider and the dates under it follow them.
- **Values:** the sentence is `deck` in `translations.js` (English in `index.html`); each value is a `<button class="val val--KEY">`. The notes are `tip_stability`, `tip_climate`, `tip_access`, `tip_celebration`, `tip_play` and `tip_place` (English in the `EN` block). Each note's shape is a `.pop--KEY` rule in `style.css`; its photo is `Images/values/KEY.jpg` (grayscale, 360 x 240).
- **Motion:** what moves and when is the `REVEAL` list in `main.js`; how it moves is the Motion part of `style.css`. Everything there runs only while the page has the class `motion`.
- **Map:** export the Current and Recent Past artboards as square JPGs (no labels) and save them as `Images/map-current-1400.jpg` / `-800.jpg` and `Images/map-1931-1400.jpg` / `-800.jpg`. The red outline and buildings are drawn in `index.html` (the `map__lines` SVGs, in the PDF's 1728 x 1728 frame). Numbers and place names are text placed by `--x` / `--y` (percent across and down the map); change a name in `index.html` and in `translations.js`.
- **Photos:** add `park-21.jpg` (1200 px wide) and `park-21-600.jpg` to `Images/album` (or `past-09.jpg` for the historic album), add a caption (`a_park_21` / `a_past_09`) to each language in `translations.js`, and raise `count` in `ALBUMS` in `main.js`. Add the same photo to the album page.
- **New document:** add a row to the table in `#materials`, newest first (there's a commented example), and put the file in `/Documents`. Delete the "Documents will be posted here" row once the first document is added.
- **Text changes:** change the English in `index.html` and the matching key in `translations.js` for each language.
- **Publishing a change:** the CSS and JS links end in `?v=14`. Raise the number in all three HTML files whenever `style.css`, `main.js` or `translations.js` change, so browsers fetch the new files instead of reusing saved ones.

## Email list (Mailchimp)

1. In Mailchimp, open **Audience > Signup forms > Embedded form**.
2. In the code it shows, find `<form action="https://....list-manage.com/subscribe/post?u=...&id=..."`. Copy the address inside the quotes.
3. Paste it into `MAILCHIMP_URL` at the top of `main.js`.

The site's own form then adds people to that audience and shows the thank-you message in the page; Mailchimp's double opt-in email still applies if it is turned on.

## Before launch

1. Delete the blocks marked `DRAFT ONLY` in `index.html`: the review-notes dialog with its floating button, and the link in the menu.
2. Add the CircularXX `.woff2` files to `/Fonts`, uncomment the `@font-face` rules at the top of `style.css`, and remove the Google Fonts lines from the HTML files.
3. Set `MAILCHIMP_URL` in `main.js` (see above).
4. Add the Google Analytics tag if RAP confirms (see the comment in `<head>`).
5. Add the location of Public Gathering #1. Confirm the historic photo credits and permissions.
6. Have a City translator review `translations.js`.
