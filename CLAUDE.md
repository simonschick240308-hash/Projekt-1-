# CLAUDE.md

Guidance for AI assistants (and humans) working in this repository.

## Project overview

**Tennisclub Sattledt – Website.** A small, fully static marketing/website for a
tennis club, written in plain **HTML, CSS, and vanilla JavaScript**. There is **no
build step, no framework, no package manager, and no backend** — the files run
directly in any browser.

The content is in **German** (`<html lang="de">`). Keep all user-facing copy in
German and match the existing tone (friendly, informal "du" form).

## Repository structure

```
.
├── index.html            # Startseite: Hero, Feature-Cards, animierte Statistiken, News, CTA
├── verein.html           # Über den Verein, Werte, Vorstand (Team-Grid)
├── training.html         # Trainingsangebot und Trainingszeiten (Schedule-Tabelle)
├── anlage.html           # Tennisanlage, Ausstattung, Öffnungszeiten
├── mitglied-werden.html  # Mitgliedsbeiträge (Price-Cards) + Anmeldeformular
├── kontakt.html          # Kontakt, Karte (iframe), Impressum + Kontaktformular
├── css/
│   └── style.css         # Einziges, zentrales Stylesheet für ALLE Seiten
├── js/
│   └── main.js           # Mobilmenü, Footer-Jahr, Zähler-Animation, Formular-Demo
└── README.md             # Kurzübersicht (Deutsch)
```

`images/` is mentioned in the README as a place for local images but is not
currently present — most images load remotely from Unsplash.

## Running locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

There are **no tests, no linters, and no build/CI pipeline** configured. "Working"
means the pages render correctly in a browser. An internet connection is needed
for the Unsplash images and the embedded map.

## Architecture & conventions

### Shared structure across pages
Every page is a standalone HTML document that re-includes the same building blocks
(there is no templating). When you change one of these, **apply the same change to
all pages** to keep them consistent:

- **Header / nav** (`.site-header` > `.nav`): identical 6-item menu on every page.
  The current page's link gets `class="active"`. The mobile hamburger is
  `.nav-toggle`.
- **Footer** (`.site-footer`): identical on every page, including the
  `<span id="year">` that JS fills with the current year.
- Every subpage (everything except `index.html`) opens with a
  `<section class="page-banner">` hero strip; `index.html` uses the larger
  `.hero` instead.
- Each page links `css/style.css` in `<head>` and `js/main.js` before `</body>`.

### CSS (`css/style.css`)
- **All styling lives in this one file** — there are no per-page stylesheets or
  inline `<style>` blocks. Add new styles here.
- Theming is driven by **CSS custom properties** in `:root` (e.g.
  `--color-primary` tennis green, `--color-accent` ball yellow, `--color-clay`,
  `--radius`, `--shadow`, `--max-width: 1140px`, `--font`). Reuse these variables
  instead of hard-coding colors/values.
- The file is organized into clearly commented sections (Buttons, Header/Nav,
  Hero, Feature cards, Stats, Page banner, Two column, Team grid, Pricing,
  Schedule table, News, Contact, CTA, Footer, Responsive). Put new rules in the
  matching section.
- Layout uses CSS Grid with `repeat(auto-fit, minmax(...))` for responsive cards.
- Responsive breakpoint is a single `@media (max-width: 860px)` block at the
  bottom that switches the nav to a collapsible mobile menu and stacks multi-
  column grids.
- Reusable component classes: `.container`, `.btn` / `.btn-accent` /
  `.btn-outline`, `.cards`/`.card`, `.two-col`, `.team-grid`/`.member`,
  `.price-table`/`.price-card` (`.featured` for the highlighted plan),
  `.schedule` (table), `.news-grid`/`.news-card`, `.contact-grid`,
  `.section-title`/`.section-subtitle`, `.cta`, `.bg-soft`.

### JavaScript (`js/main.js`)
One file, no dependencies, wrapped in a single `DOMContentLoaded` handler. Each
feature **guards for the existence of its elements** (`if (el) {...}`) so the same
script can be safely loaded on every page. Current features:

- **Mobile nav toggle** — toggles `.open` on `.nav-links`; also closes the menu
  when a link is clicked.
- **Footer year** — sets `#year` to the current year.
- **Animated stat counters** — any `.stat-number[data-target]` counts up when
  scrolled into view (via `IntersectionObserver`). Optional `data-suffix`
  (e.g. `+`). Used on `index.html`.
- **Contact/membership form demo** — a form with `id="contact-form"` and a status
  element `id="form-note"` shows a success message on submit. **This is
  frontend-only; there is no backend** — submissions are not sent anywhere.
  Both `kontakt.html` and `mitglied-werden.html` use these IDs.

Follow the existing style when adding JS: vanilla DOM APIs, `function` expressions
(not arrow functions for the top-level handlers), German comments, and always
null-check elements.

## Content / data notes

- Club details (address `Sportplatzstraße 1, 4642 Sattledt`, names, fees, news
  dates, member counts) are **placeholder/sample data** and should be replaced
  with real values when known.
- Images are loaded from **Unsplash** via remote URLs. To use local images,
  add them under `images/` and update the `src`/`url(...)` references.

## Git workflow

- Active development branch for this work: **`claude/claude-md-docs-itHyG`**.
- Develop on the designated branch, commit with clear messages, and push with
  `git push -u origin <branch-name>`. Do **not** push to `main` or open a pull
  request unless explicitly asked.

## Quick checklist when editing

- [ ] Changed the nav or footer? Update **all** HTML pages identically.
- [ ] New styles go in `css/style.css`, reusing `:root` variables and the right
      section.
- [ ] New JS goes in `js/main.js`, guarded with element existence checks.
- [ ] Keep user-facing text in German, informal "du".
- [ ] Verify in a browser (no automated tests exist).
