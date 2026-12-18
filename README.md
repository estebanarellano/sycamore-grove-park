# Sycamore Grove Park & Ramona Hall Master Plan: website

A single scrolling page plus two photo-album pages, in plain HTML, CSS and JavaScript. It uses no framework and no build step, so it deploys like the other master plan sites (GitHub, then Vercel or any static host).

## Files

| File | What it does |
|---|---|
| `index.html` | The page, in order: opening, values, Get Involved, The Park, The Plan, The Team, FAQ, Project Materials, footer |
| `album-park.html`, `album-past.html` | The photo albums as pages. On the main page the photos open in a lightbox instead; these pages are for browsers without JavaScript |
| `style.css` | All styles. Colors, type and spacing are set once at the top under "Tokens" |
| `main.js` | Menu, language switch, value notes, stickers and the Save the Date window (with Add to calendar), map views, the photo lightbox, phases and their dropdowns, copying the email address, new tabs for links to other sites, the email list, entrance motion and its switch, fitting the larger sections to one screen, and help for very sensitive scroll wheels |
| `translations.js` | Spanish, Cantonese (Traditional Chinese) and Mandarin (Simplified Chinese) for every piece of text, including map labels, notes and photo captions |
| `Images/` | Photos by Rio Asch Phoenix (the opening photo is `hero-grove-*`; the small value photos are grayscale crops in `Images/values`), historic photos (`Images/album/past-*`), the team's park maps (`map-current-*`, `map-1931-*`) and the Time Immemorial photo; the four phase photos in The Plan are in `Images/plan` |
| `Logo/rap-logo.svg` | LA Rec & Parks logo. The pages use an inline copy so it can turn white on black |
| `Images/rposd-logo-240.png` | The funder's logo (LA County Regional Park and Open Space District), in the footer |
| `Calendar/community-gathering-1.ics` | The calendar file behind "Add to calendar" (Apple, Outlook and others) |
| `Fonts/`, `Documents/` | Empty for now. `Fonts/` is for the CircularXX web font files (see Fonts below) |

## Design rules (from the team's comments)

- Only cream (RAP Sand) and black backgrounds, alternating section by section (since December 18: opening cream, values black, Get Involved cream, The Park black, The Plan cream, The Team black, FAQ cream, Project Materials black).
- One screen per section on laptops and desktops. The page snaps from section to section. On phones it scrolls normally.
- The opening follows the team's sketches (December 11 and 18), in the site's own type: the site's name large on the left with "in Northeast Los Angeles" under it (a button to the map), the photo tilted on the right with a sticker on two corners (chosen language only), then "Learn more" in the chosen language and Spanish (English on the other pages), standing still, above the arrow down.
- Section arrows: one pair that stays in place while the page scrolls: up just under the header bar, down at the bottom (on phones both sit in the bottom right corner). As you scroll they point at the sections before and after the one on screen; pointing at one, or reaching it with the Tab key, opens it into a button with that section's name. They are hidden on the opening (it has its own "Learn more"); below the values the down arrow always reads "Get Involved" above the arrow; at the end it goes back to the top. The names come from each section's `data-nav` (keys `sec_*` in `translations.js`).
- Time Immemorial has the large circle and the land acknowledgment, without a photo card.
- The values section (on black) starts with "A master plan is a guide for the future of the park.", then one centered sentence. Each value is written in its own color with a small park photo tinted that color; pointing at, focusing or tapping a value lights it up, brings its photo up larger and opens a short note in its own shape.
- Stickers can be any color except red and green (the team). Both are buttons with their call to action in a pill (sentence case). Join the Community Advisory Board is RAP yellow (`--rap-yellow` in `style.css`, a stand-in until we have RAP's exact value) and goes to the Youform form; Save the Date is RAP Dark Orange, a shade deeper so its white text is easy to read, and opens a small window with the details and Add to calendar.
- The map views read Recent Past, Current, Time Immemorial; Current is in the middle and opens first. Each view has its own list and photo album. Photos open in a lightbox over the page: big arrows (or the arrow keys, or a swipe) move between photos; Close, Escape or a click outside the photo closes it.
- The Plan follows the team's sketch: the four phases on the left; the chosen phase in a box on the right, its circle on the box's corner, its description beside a photo, and its activities as dropdowns (the name large; the description, smaller, opens under it, one at a time). The box keeps room for the longest description, so opening one never moves the page. The phase happening today opens first.
- The team's email address copies when clicked (everywhere on the site). Links to other sites open in a new tab and say so to screen readers.
- RAP colors; the timeline tints (green, peach, coral, plum, blue) mark the values and the kinds of events. The map uses the red from the team's map drawings.
- Header buttons, in order: Reduce motion, Get Involved, language, Menu.
- Accessible: every control works by keyboard and touch. Motion follows the device's "reduce motion" setting, and the "Reduce motion" switch (in the header bar, the menu and the footer) turns it off.

## Updating

- **Phases (The Plan):** each phase circle carries the dates it covers (`data-from`, `data-to`, as `YYYY-MM-DD`); the one that includes today opens first. Each activity is `<li class="act act--KIND">` holding a `<details name="acts-N">` (N is the phase number, so only one opens at a time): its `<summary>` has the number and the name, and the description (`act__text`) follows; KIND sets the color (`gather`, `meeting`, `doc`, `eir`, `final`, `sessions`, `survey`, `review`). The numbers (01, 02...) are typed in each item. Each phase's photo is `Images/plan/phase-N.jpg` (800 px wide, 4:3) and `phase-N-480.jpg`, with its alt text `alt_phase_N`. On laptops main.js makes the box's type a little smaller if the tallest phase wouldn't fit one screen.
- **Stickers (opening):** in `index.html` under STICKERS. The Advisory Board sticker links to the Youform form; take it down after January 11, 2027. Sticker text shrinks a little by itself when a line would not fit its circle.
- **Event window and calendar:** the window is `#event-win` near the end of `index.html`. If the date, time or place changes, change its `data-start`, `data-end` (with the -08:00 or -07:00 time-zone offset) and `data-where`; the dates in the stickers, The Plan and Get Involved (`gathering_1_*` in `translations.js`); and `Calendar/community-gathering-1.ics` (times there are in UTC). Put the flyer where the window says FLYER.
- **Opening text:** "Learn more" is `learn_more` in `translations.js` (English in `index.html`, and in the `EN` block for the second line on other-language pages); "in Northeast Los Angeles" is `ne_la`. The large name is `site_name`.
- **The Plan's timeline slider:** each phase button has `data-start` and `data-end` (its dates); the slider and the dates under it follow them.
- **Values:** the short line above is `deck_lead`; the sentence is `deck` in `translations.js` (English in `index.html`); each value is a `<button class="val val--KEY">`. The notes are `tip_stability`, `tip_climate`, `tip_access`, `tip_celebration` and `tip_play`.
- **Motion:** what moves and when is the `REVEAL` list in `main.js`; how it moves is the Motion part of `style.css`. Everything there runs only while the page has the class `motion`.
- **Map:** export the Current and Recent Past artboards as square JPGs (no labels) and save them as `Images/map-current-1400.jpg` / `-800.jpg` and `Images/map-1931-1400.jpg` / `-800.jpg`. The red outline and buildings are drawn in `index.html` (the `map__lines` SVGs, in the PDF's 1728 x 1728 frame). Numbers and place names are text placed by `--x` / `--y` (percent across and down the map); change a name in `index.html` and in `translations.js`.
- **Photos:** add `park-21.jpg` (1200 px wide) and `park-21-600.jpg` to `Images/album` (or `past-13.jpg` for the historic album), add a caption (`a_park_21` / `a_past_13`) to each language in `translations.js`, and raise `count` in `ALBUMS` in `main.js`. Add the same photo to the album page.
- **Map photo credit:** the line under the map (`map__credit`) shows the credit for the view that is open; add one for another view with `data-view-panel="current"`.
- **New document:** add a row to the table in `#materials`, newest first (there's a commented example), and put the file in `/Documents`. Delete the "Documents will be posted here" row once the first document is added.
- **Text changes:** change the English in `index.html` and the matching key in `translations.js` for each language.
- **Publishing a change:** the CSS and JS links end in `?v=22`. Raise the number in all three HTML files whenever `style.css`, `main.js` or `translations.js` change, so browsers fetch the new files instead of reusing saved ones.

## Email list (Mailchimp)

1. In Mailchimp, open **Audience > Signup forms > Embedded form**.
2. In the code it shows, find `<form action="https://....list-manage.com/subscribe/post?u=...&id=..."`. Copy the address inside the quotes.
3. Paste it into `MAILCHIMP_URL` at the top of `main.js`.

The site's own form then adds people to that audience and shows the thank-you message in the page; if double opt-in is turned on, the page asks people to check their email to confirm.

It is set (December 11, 2026) to the team's embedded form, from the "email signup code" tab in the Website Outline doc. To change the audience, repeat the steps above with the new form's code.

Sign-ups from this site get a Mailchimp tag so the team can find them: `MAILCHIMP_TAG` in `main.js`, the number in the hidden `tags` field of the embedded form code (December 14, 2026: `4217564`). Leave it empty for no tag.

## Fonts

The whole site uses one font setting (`--font` in `style.css`), with RAP's CircularXX first, so it shows everywhere once its files are added. Until then Figtree (Google Fonts) stands in.

The CircularXX files in RAP's creative toolkit are Lineto **desktop** fonts. Lineto's license (sections 3.03 and 3.16) does not allow desktop font files on a website or any server reachable from the internet; a website needs Lineto's web font files, licensed for the site's domain (priced by monthly page views). With those:

1. Put the `.woff2` files in `/Fonts` as `CircularXX-Light.woff2`, `CircularXX-Regular.woff2` and `CircularXX-Medium.woff2` (and Bold, if included).
2. Uncomment the `@font-face` rules at the top of `style.css` and paste in Lineto's disclaimer there, word for word (the license asks for it).
3. Remove the three Google Fonts lines from `index.html` and the album pages.

The layout has been checked with CircularXX (on a desktop copy, locally only): every section still fits one screen in all four languages.

## Before launch

1. Delete the blocks marked `DRAFT ONLY` in `index.html`: the review-notes dialog with its floating button, and the link in the menu.
2. Fonts: see Fonts below. Then remove the Google Fonts lines from the HTML files.
3. Check that `MAILCHIMP_URL` in `main.js` still points to the right Mailchimp audience (see above).
4. Add the Google Analytics tag if RAP confirms (see the comment in `<head>`).
5. Confirm the Community Gathering #1 venue, the historic photo credits and permissions, and the consultant links. Remove the Advisory Board sticker after its deadline.
6. Have a City translator review `translations.js`.
