# The Smoores Kitchen

Personal recipe site and cooking journal, served at https://thesmoores.com by GitHub Pages (Jekyll,
built by GitHub from the `main` branch). The owner messages Claude in plain English
("add the chili I made tonight", "log Christmas 2026") and Claude edits these files, commits and pushes.

## Where things go

| Kind | Folder | File name | Template |
|---|---|---|---|
| Recipe | `_recipes/` | `kebab-case-title.md` (e.g. `beef-chili.md`) | `templates/recipe.md` |
| Cooking note (blog post) | `_posts/` | `YYYY-MM-DD-kebab-title.md` | `templates/note.md` |
| Holiday menu | `_holidays/` | `YYYY-holiday-name.md` (e.g. `2026-thanksgiving.md`) | `templates/holiday.md` |

- A recipe's file name (without `.md`) is its slug. Holidays and notes link to recipes by listing slugs in
  `recipes: [...]`; recipe pages then show "Made for" automatically.
- Dishes on a holiday menu that have no recipe page go in `other_dishes`.
- `category` groups the Recipes page. Reuse existing categories (check `_recipes/`) before inventing one.
- Set `added:` to today's date on new recipes (the home page lists newest first).

## How to handle requests

- Before adding a recipe, check `_recipes/` for an existing one (same dish, different wording). If it
  exists, add a dated bullet under `## Notes` or adjust it instead of making a duplicate.
- "I made X tonight / for dinner": add a note in `_posts/` dated today; if X has a recipe, link it and add a
  dated line to that recipe's Notes. If the owner gives a recipe and there isn't one, create it.
- Holiday logs: one file per holiday per year. Create recipe pages for dishes they gave recipes for;
  list the rest under `other_dishes`.
- Keep the owner's wording for notes. Fix obvious typos, don't rewrite their voice.
- Use real, plain quantities. Never invent ingredients, amounts, times or temperatures that the owner did not
  give; if something important is missing, leave it out or ask.
- The site is public (just not indexed by search engines). Don't put addresses, phone numbers, full names of
  guests, or other private details on it; ask if unsure.
- Photos: put them in `assets/img/` as JPEG, resized to ~1600px on the long side, and ALWAYS strip
  EXIF/GPS metadata first (phone photos carry the home location; e.g. Pillow: open, apply
  `ImageOps.exif_transpose`, save without `exif=`). Name them like `2026-thanksgiving-turkey.jpg` and
  reference with `![alt](/assets/img/file.jpg)`. Mention people-in-photo privacy if a photo shows faces.

## Publishing

Commit to `main` with a short message ("Add beef chili recipe", "Log Christmas 2026") and push.
GitHub Pages rebuilds in about a minute. Don't change `CNAME`, `robots.txt`, or the `noindex` meta tag
in `_layouts/default.html`.

To preview locally: `bundle exec jekyll build` (or `jekyll build` with the github-pages gem installed).
