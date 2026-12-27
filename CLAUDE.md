# The Smoores Kitchen

Personal recipe site and cooking journal, served at https://thesmoores.com by GitHub Pages (Jekyll,
built by GitHub from the `main` branch). The owner messages Claude in plain English
("add the chili I made tonight", "log Christmas 2026") and Claude edits these files, commits and pushes.

## Where things go

| Kind | Folder | File name | Template |
|---|---|---|---|
| Recipe | `_recipes/` | `kebab-case-title.md` (e.g. `beef-chili.md`) | `templates/recipe.md` |
| Cooking note (blog post) | `_posts/` | `YYYY-MM-DD-kebab-title.md` | `templates/note.md` |
| Holiday year (Time Capsule) | `_holidays/<holiday-slug>/` | `YYYY.md` (e.g. `_holidays/christmas/2026.md`) | `templates/holiday.md` |
| Holiday "Recipes & Musings" | `holidays/` | `<holiday-slug>.md` (already exists; write in the body) | — |

- A recipe's file name (without `.md`) is its slug. Holidays and notes link to recipes by listing slugs in
  `recipes: [...]`; recipe pages then show "Made for" automatically.
- Dishes on a holiday menu that have no recipe page go in `other_dishes`.
- The Holidays page and the home page only list a holiday once it has something in it: a year file, a recipe
  with `holidays: [<slug>]`, or text in `holidays/<slug>.md` (worked out in `_includes/holiday-stats.html`).
  Empty holidays still exist at their address; they are just not listed.
- Holidays are listed in calendar order in `_data/holidays.yml` (slug + display name). Adding a holiday =
  add it there AND create `holidays/<slug>.md` (copy an existing one, change `holiday:` and `permalink:`).
- Each holiday page (`/holidays/<slug>/`) shows **Recipes & Musings** (the body of `holidays/<slug>.md`,
  plus every recipe used in any of its years or with `holidays: [<slug>]` in its front matter) and a
  **Time Capsule** showing each year as a heading with its text and photos under it (no link to click). Page titles ("Christmas 2026") are built from the folder and
  file name; no `title:` needed in year files.
- Year files may be photo-only (just `date:` and `photos:`). Earlier years (before 2027) are mostly
  photo records; from 2027 the owner writes text for each holiday.
- `category` groups the Recipes page. Reuse existing categories (check `_recipes/`) before inventing one.
- The Recipes page has a search bar (`assets/recipe-search.js`). It covers title, category, tags, source,
  description and everything above the `## Instructions` heading, so keep that heading name in recipes.
- Set `added:` to today's date on new recipes. The home page lists every recipe A to Z.
- `family: true` marks a recipe handed down by a family member or friend (`source:` is then just their name,
  e.g. `Mom Porter`). It shows "from Mom Porter" in handwriting, lists the recipe under "From family and
  friends" on the home page, and adds "More from Mom Porter" to the recipe page. Leave it off for cookbooks,
  websites and chefs.
- A recipe's lead photo is `cover:` if set, otherwise the first entry in `photos:`. It appears beside the title,
  on the recipe's cards, under "In pictures" on the home page, and as the preview image when a link is texted.
- Recipe pages put `## Ingredients` on an index card beside the next section (`## Instructions`), with any
  later sections (`## Tips`, `## Notes`, `## Photos`) full width below. Keep Ingredients as the first heading.

## How to handle requests

- Before adding a recipe, check `_recipes/` for an existing one (same dish, different wording). If it
  exists, add a dated bullet under `## Notes` or adjust it instead of making a duplicate.
- "I made X tonight / for dinner": add a dated line to that recipe's Notes (the owner removed the Notes
  section from the menu and homepage, so don't create `_posts/` entries unless asked). If the owner gives a
  recipe and there isn't one, create it.
- Holiday logs: one file per holiday per year. Create recipe pages for dishes they gave recipes for;
  list the rest under `other_dishes`. General thoughts about a holiday that aren't tied to one year go
  in that holiday's Recipes & Musings (`holidays/<slug>.md`).
- Building the Time Capsule from Google Photos: match photos by date to the holiday (the day itself, or
  the day before/after for meals cooked ahead or eaten later), pick food photos, put them in
  `assets/img/holidays/<slug>/<year>/`, and list them under `photos:` in `_holidays/<slug>/<year>.md`.
  Show the owner which photos were picked before publishing a large batch.
- Keep the owner's wording for notes. Fix obvious typos, don't rewrite their voice.
- Use real, plain quantities. Never invent ingredients, amounts, times or temperatures that the owner did not
  give; if something important is missing, leave it out or ask.
- The site is public (just not indexed by search engines). Don't put addresses, phone numbers, full names of
  guests, or other private details on it; ask if unsure.
- Photos: put them in `assets/img/` as JPEG, resized to ~1600px on the long side, and ALWAYS strip
  EXIF/GPS metadata first (phone photos carry the home location; e.g. Pillow: open, apply
  `ImageOps.exif_transpose`, save without `exif=`). Name them descriptively (e.g. `turkey.jpg`); holiday photos go in `assets/img/holidays/<slug>/<year>/` and
  reference with `![alt](/assets/img/file.jpg)`. Mention people-in-photo privacy if a photo shows faces.

## Publishing

Commit to `main` with a short message ("Add beef chili recipe", "Log Christmas 2026") and push.
GitHub Pages rebuilds in about a minute. Don't change `CNAME`, `robots.txt`, or the `noindex` meta tag
in `_layouts/default.html`.

To preview locally (Windows, Ruby is at `C:\Ruby33-x64`): the full `github-pages` gem does not install on
this machine, so use a Gemfile outside the repo with `jekyll 3.10.0`, `kramdown 2.4.0`, `kramdown-parser-gfm
1.1.0`, `liquid 4.0.4`, `webrick`, `tzinfo ~> 1.2` and `tzinfo-data` (the versions GitHub Pages runs), then
`bundle exec jekyll build -s <repo> -d <out>` and serve `<out>` with `python -m http.server`. Run `bundle
install` from PowerShell, not Git Bash. Preview design changes this way before pushing.

## Design

- Look: an ink-black masthead and footer (from the night skyline photo on the home page) around cool white
  paper. Recipes sit on ruled index cards: a red rule on top, blue ruled lines between ingredients. Gold is
  used only on black. All colours and fonts are tokens at the top of `assets/style.css`, with a dark-mode set.
- Fonts (Google Fonts, linked in `_layouts/default.html`): Fraunces for headings, Figtree for text, Caveat for
  handwritten "from ..." names only.
- `assets/site.js` adds the extras: ingredient tick-boxes, Print / Share / Keep screen on, the photo viewer,
  and the "next holiday" badge, shown when a listed holiday is within six weeks (dates are worked out per
  holiday slug, so add a rule there for a new holiday).
- `_data/holidays.yml` has a `when:` line per holiday, shown under its name.
- No emoji or icons as decoration. Keep pages readable with JavaScript off.
