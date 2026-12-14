# Sycamore Grove Park & Ramona Hall Master Plan: website

A single scrolling page plus two photo-album pages, in plain HTML, CSS and JavaScript. It uses no framework and no build step, so it deploys like the other master plan sites (GitHub, then Vercel or any static host).

## Files

| File | What it does |
|---|---|
| `index.html` | The page, in order: opening, values, The Park, The Plan, Get Involved, The Team, FAQ, Project Materials, footer |
| `album-park.html`, `album-past.html` | The photo albums as pages. On the main page the photos open in a window instead; these pages are for browsers without JavaScript |
| `style.css` | All styles. Colors, type and spacing are set once at the top under "Tokens" |
| `main.js` | Menu, language switch, value notes, the opening's alternating line, stickers and the Save the Date window (with Add to calendar), map views, photo window, phases, copying the email address, new tabs for links to other sites, email list, entrance motion and its switch, fitting The Park and The Plan to one screen, help for very sensitive scroll wheels |
| `translations.js` | Spanish, Cantonese (Traditional Chinese) and Mandarin (Simplified Chinese) for every piece of text, including map labels, notes and photo captions |
| `Images/` | Photos by Rio Asch Phoenix (the opening photo is `hero-grove-*`; the small value photos are grayscale crops in `Images/values`), historic photos (`Images/album/past-*`, `imm-*`), the team's park maps (`map-current-*`, `map-1931-*`) and the Time Immemorial photo |
| `Logo/rap-logo.svg` | LA Rec & Parks logo. The pages use an inline copy so it can turn white on black |
| `Images/rposd-logo-240.png` | The funder's logo (LA County Regional Park and Open Space District), in the footer |
| `Calendar/community-gathering-1.ics` | The calendar file behind "Add to calendar" (Apple, Outlook and others) |
| `Fonts/`, `Documents/` | Empty for now |

## Design rules (from the team's comments)

- Only cream (RAP Sand) and black backgrounds, alternating section by section.
- One screen per section on laptops and desktops. The page snaps from section to section. On phones it scrolls normally.
- The opening follows the team's sketch (December 11), in the site's own type: the site's name large on the left, the photo tilted on the right with a sticker on two corners (chosen language only), then one line that alternates between the chosen language and Spanish (English when Spanish or Chinese is chosen), and an arrow down. With motion off, both lines show.
- Every section after the opening has an up arrow (to the section before) and a down arrow (to the next; the last goes back to the top). On laptops and desktops they appear only when the pointer nears the top or bottom of the screen, while the page scrolls, or with the Tab key, so they take no room; the up arrow sits in the middle of the header bar. On phones they always show.
- Time Immemorial has the large circle and the land acknowledgment, without a photo card.
- The values section is one centered sentence. Each value has a small park photo; words and photos stay gray until pointed at, focused or tapped, then take their color and open a short note in their own shape.
- Stickers can be any color except red and green (the team). Join the Community Advisory Board is RAP Blue; Save the Date is RAP Dark Orange, a shade deeper so its white text is easy to read. Save the Date opens a small window with the details and Add to calendar.
- Each map view has its own list and photo album. Photos open in a window on the page (drag it by its top bar; arrows or arrow keys move between photos).
- The Plan follows the team's sketch: the four phases on the left; the chosen phase in a box on the right, its circle on the box's corner, with every activity's description showing. The phase happening today opens first.
- The team's email address copies when clicked (everywhere on the site). Links to other sites open in a new tab and say so to screen readers.
- RAP colors; the timeline tints (green, peach, coral, plum, blue) mark the values and the kinds of events. The map uses the red from the team's map drawings.
- Accessible: every control works by keyboard and touch. Motion follows the device's "reduce motion" setting, and the "Reduce motion" switch (menu and footer) turns it off and stops the opening's line from switching. Animated titles are read whole by screen readers.

## Updating

- **Phases (The Plan):** each phase circle carries the dates it covers (`data-from`, `data-to`, as `YYYY-MM-DD`); the one that includes today opens first. Each activity is `<li class="act act--KIND">` with its name and its description (`act__text`); KIND sets the color (`gather`, `meeting`, `doc`, `eir`, `final`, `sessions`, `survey`, `review`). The numbers (01, 02...) are typed in each item. On laptops main.js makes the box's type a little smaller if the tallest phase wouldn't fit one screen.
- **Stickers (opening):** in `index.html` under STICKERS. To link the Advisory Board sticker, add `href="FORM ADDRESS" target="_blank" rel="noopener"` to it. Take it down after January 5, 2027. Sticker text shrinks a little by itself if a language's words don't fit the circle.
- **Event window and calendar:** the window is `#event-win` near the end of `index.html`. If the date, time or place changes, change its `data-start`, `data-end` (with the -08:00 or -07:00 time-zone offset) and `data-where`; the dates in the stickers, The Plan and Get Involved (`gathering_1_*` in `translations.js`); and `Calendar/community-gathering-1.ics` (times there are in UTC). Put the flyer where the window says FLYER.
- **Opening text:** the line is `hero_line` in `translations.js`; English is in `index.html` and, for the alternating line on other-language pages, in the `EN` block. The large name is `site_name`.
- **DRAFT mark on The Park:** delete the `<span class="draft-mark">` in `index.html` once the text is approved.
- **The Plan's timeline slider:** each phase button has `data-start` and `data-end` (its dates); the slider and the dates under it follow them.
- **Values:** the sentence is `deck` in `translations.js` (English in `index.html`); each value is a `<button class="val val--KEY">`. The notes are `tip_stability`, `tip_climate`, `tip_access`, `tip_celebration` and `tip_play` (English in the `EN` block). Each note's shape is a `.pop--KEY` rule in `style.css`; its photo is `Images/values/KEY.jpg` (grayscale, 360 x 240).
- **Motion:** what moves and when is the `REVEAL` list in `main.js`; how it moves is the Motion part of `style.css`. Everything there runs only while the page has the class `motion`.
- **Map:** export the Current and Recent Past artboards as square JPGs (no labels) and save them as `Images/map-current-1400.jpg` / `-800.jpg` and `Images/map-1931-1400.jpg` / `-800.jpg`. The red outline and buildings are drawn in `index.html` (the `map__lines` SVGs, in the PDF's 1728 x 1728 frame). Numbers and place names are text placed by `--x` / `--y` (percent across and down the map); change a name in `index.html` and in `translations.js`.
- **Photos:** add `park-21.jpg` (1200 px wide) and `park-21-600.jpg` to `Images/album` (or `past-13.jpg` for the historic album), add a caption (`a_park_21` / `a_past_13`) to each language in `translations.js`, and raise `count` in `ALBUMS` in `main.js`. Add the same photo to the album page.
- **Map photo credit:** the line under the map (`map__credit`) shows the credit for the view that is open; add one for another view with `data-view-panel="current"`.
- **New document:** add a row to the table in `#materials`, newest first (there's a commented example), and put the file in `/Documents`. Delete the "Documents will be posted here" row once the first document is added.
- **Text changes:** change the English in `index.html` and the matching key in `translations.js` for each language.
- **Publishing a change:** the CSS and JS links end in `?v=18`. Raise the number in all three HTML files whenever `style.css`, `main.js` or `translations.js` change, so browsers fetch the new files instead of reusing saved ones.

## Email list (Mailchimp)

1. In Mailchimp, open **Audience > Signup forms > Embedded form**.
2. In the code it shows, find `<form action="https://....list-manage.com/subscribe/post?u=...&id=..."`. Copy the address inside the quotes.
3. Paste it into `MAILCHIMP_URL` at the top of `main.js`.

The site's own form then adds people to that audience and shows the thank-you message in the page; if double opt-in is turned on, the page asks people to check their email to confirm.

It is set (December 11, 2026) to the team's embedded form, from the "email signup code" tab in the Website Outline doc. To change the audience, repeat the steps above with the new form's code.

Sign-ups from this site get a Mailchimp tag so the team can find them: `MAILCHIMP_TAG` in `main.js`, the number in the hidden `tags` field of the embedded form code (December 14, 2026: `4217564`). Leave it empty for no tag.

## Before launch

1. Delete the blocks marked `DRAFT ONLY` in `index.html`: the review-notes dialog with its floating button, and the link in the menu.
2. Add the CircularXX `.woff2` files to `/Fonts`, uncomment the `@font-face` rules at the top of `style.css`, and remove the Google Fonts lines from the HTML files.
3. Check that `MAILCHIMP_URL` in `main.js` still points to the right Mailchimp audience (see above).
4. Add the Google Analytics tag if RAP confirms (see the comment in `<head>`).
5. Confirm the Community Gathering #1 venue, the historic photo credits and permissions, and the consultant links. Remove the Advisory Board sticker after its deadline.
6. Have a City translator review `translations.js`.
