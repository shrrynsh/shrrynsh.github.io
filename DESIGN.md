# Design guidelines: shrrynsh.github.io

This file sets out how every page on the site looks and reads. It is the reference for any change, made by
hand or with an assistant. `assets/css/site.css` implements these rules. If the two ever disagree, change
one of them so they agree again; don't leave a page as the odd one out.

`design-notes.md` holds research from an early redesign and is out of date. Where it conflicts with this
file, this file wins. Jekyll publishes neither file (see `exclude:` in `_config.yml`).

Contents: 1 Principles · 2 Colour · 3 Typography · 4 Spacing · 5 Layout · 6 Shared page parts ·
7 Page types · 8 Figures · 9 Tables · 10 Equations · 11 Images · 12 Links and citations ·
13 Writing · 14 Accessibility · 15 Rejected directions · 16 Workflow · 17 Checklist for a new page

---

## 1. Principles

1. **Consistency comes first.** Every page uses the same tokens, classes and page parts. A new page reuses
   what exists. Never add a font, colour, size or spacing value for one page only; if something new is
   truly needed, add a token to `:root` and use it everywhere it applies.
2. **A minimal academic page,** in the spirit of jonbarron.info. It should read as a serious researcher's
   site: plain, well composed and quiet.
3. **One column, one left edge.** Headings, text, lists, images and the top bar all start on the same line.
   Nothing hangs in the margin.
4. **Plain text links.** Links are blue text. Rows of links are separated by slashes.
5. **No decoration.** No cards, boxes, pills, badges, tags, shadows, gradients, rounded corners, emoji or
   decorative icons. Nothing moves on its own. Hover changes colour (in the top bar it also draws a line
   under the link). The top bar keeps its place and shape while you read: it only turns to glass once the
   page moves under it. On phones its links fold into a menu that opens only when tapped.
6. **Content does the work.** Detail pages read like a short paper: flowing prose, numbered figures drawn
   like paper figures, and real tables.
7. **Check desktop and phone.** Every change is looked at around 1440 px and 390 px wide before it ships.

---

## 2. Colour

One cool off-white page, grey text, one blue accent and a dark footer band. Always use the tokens; never
write a hex value in a new rule.

| Token | Value | Used for |
|---|---|---|
| `--bg` | `#f6f7f9` | Page background |
| `--ink` | `#111111` | Headings, the name in the intro |
| `--text` | `#414141` | Body text |
| `--title` | `#2a2d33` | Item titles, bold names, caption lead-ins, SVG ink |
| `--subtle` | `#4a4f57` | Venues, organisations, table headers |
| `--muted` | `#686d75` | Secondary text: authors, dates, captions, intros (5.2:1 on `--bg`) |
| `--accent` | `#2b6cc4` | Links, the accent word of headings, note labels, "ours" in figures |
| `--accent-deep` | `#00449e` | Link hover |
| `--sep` | `#b3b8c0` | Slash separators, table header rules |
| `--rule` | `#dde1e7` | Hairlines: list dividers, table rows, image borders |
| `--bar` | `#ececef` | The top bar: a neutral silver one step darker than the page |
| `--bar-glass` | `rgba(234, 235, 238, 0.72)` | The top bar once the page has scrolled under it |
| `--night` | `#1e1e24` | The footer band |
| `--night-text` | `#b4b8bf` | Secondary text on `--night` (8:1) |

Fixed values that are part of the system (already in `site.css`; don't add more):

- Award line (`.cv-award`): `#a04a08`.
- Underline under links in prose: `#c4d4ec`. Hover underline elsewhere: `#aab4c3`.
- Top bar edges: hairline `rgba(17, 17, 17, 0.07)` (`0.09` once scrolled); the shadow below it once
  scrolled, `0 10px 24px -18px rgba(17, 17, 17, 0.35)`.
- On `--night`: footer text `#e6e6e6`; footer icons `#c9ccd2`, `#ffffff` on hover.
- Thumbnail background: `#ffffff`.
- Extra SVG greys, used only inside figures: `#d5d9df` (light strokes), `#9aa1ab` (minor marks) and
  `#eef1f5` (a shaded plane or region).

Rules:

- Blue is the only hue. It marks links, the accent word of headings, section labels on detail pages and the
  key series in a figure. Don't use it for decoration.
- Contrast: body text and `--muted` pass WCAG AA on `--bg`. Don't make text lighter than `--muted`.
- The site is light only (`<meta name="color-scheme" content="light">`). There is no dark mode.

---

## 3. Typography

### Typeface

**IBM Plex Sans** is used everywhere, in weights 400, 500 and 600 plus italic 400, loaded from Google Fonts
with exactly this line:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" />
```

There is no second family. The only exception is the BibTeX block (`.cite`), which uses the system
monospace stack. SVG text inherits Plex from `.figure-body svg { font-family: var(--font) }`.

### Base

- Root size: 16 px, or 15.5 px at ≤768 px.
- Body line height: 1.55. Long-form prose: `--lh-prose` (1.65).

### Type scale

Use only these tokens:

| Token | Size | Used for |
|---|---|---|
| `--fs-xs` | 0.8rem | Column labels in image grids, BibTeX |
| `--fs-sm` | 0.875rem | Authors, venues, dates, breadcrumbs, link rows, captions, references |
| `--fs-md` | 0.95rem | Subtitles, descriptions, navigation, table text, "More …" links |
| `--fs-base` | 1rem | Section intros, note labels, the contact row |
| `--fs-prose` | 1.1rem (1.05rem at ≤768 px) | Long-form text: the bio, notes, project and paper pages |
| `--fs-title` | 1.15rem | Item titles (papers, projects, reading items, h4 subheads), the name in the top bar |
| `--fs-sub` | 1.25rem (1.1rem at ≤768 px) | Homepage subtitle, reading-list topics |
| `--fs-h2` | clamp(1.45rem, 1.25rem + 0.6vw, 1.75rem) | Section headings, the title of a detail page |

The one size outside the scale is the name on the homepage: `clamp(2.2rem, 1.4rem + 2.4vw, 3rem)`, weight 600.

### Weight, tracking and case

- **600** for headings, item titles, the name and bold lead-ins (`<b>`). 700 is not loaded and never used.
- **500** only for the current nav item, the "More …" links and table header cells.
- **400** for everything else, including every label inside figures.
- Letter spacing: −0.03em on the homepage name, −0.02em on section headings and page titles, −0.01em on item
  titles. Text is otherwise untracked.
- No all-caps labels, no letter-spaced eyebrows above headings, no monospace labels.
- Italic is for venues (`.cover-venue`), journal names in references, paper titles in the news list, Latin
  maths symbols, reference rows in tables (`.is-ref`) and the notes in `.reading-notes`.

### Two-tone section headings

Section headings on index pages are short phrases. The leading words are ink and the last word is accent:

```html
<h2 class="feature-title" id="projects-title">Selected <a href="https://github.com/shrrynsh">Projects</a></h2>
<h2 class="feature-title" id="news-title">Latest <span class="accent">Updates</span></h2>
```

Make the accent word a link only when there is a natural outside index (Scholar for publications, GitHub
for projects); otherwise use `<span class="accent">`. In use: Featured/All Publications, Latest Updates,
Selected/All Projects, Experience & Education, Reading List, Upcoming Posts, Page not found.

Everything else is in sentence case: page titles of detail pages are exact paper or project titles, and
`h3`/`h4` headings inside pages use sentence case.

### Characters

Use real typographic characters: ’ “ ” – — − × ′ …

- En dash with spaces for date ranges: `Jun 2026 – Aug 2026`, `Aug – Oct 2025`.
- `&nbsp;` in `et&nbsp;al.`, `IIT&nbsp;Roorkee` and around `=`, `<` and `>` in equations.
- A middle dot `·` joins parts of a `<title>` (`Projects · Shreyansh Modi`) and date and topic in
  a project's `.cover-meta` line. Rows of links use slashes, which CSS draws; don't type them.
- Spelling is British: colour, behaviour, optimise, organisation, randomised.

---

## 4. Spacing

| Token | Value | Typical use |
|---|---|---|
| `--s1` | 0.5rem | Small gaps |
| `--s2` | 1rem | Gaps inside an item; breadcrumb to title; footer lines |
| `--s3` | 1.5rem | Before figures, tables and h4 subheads; gap below section intros |
| `--s4` | 2rem | Between publication rows and project entries; between note sections |
| `--section` | clamp(2rem, 1.25rem + 1.6vw, 2.75rem) | Between sections, before the footer |
| `--measure` | 42rem | Longest comfortable line |
| `--media` | 12.2rem | Publication thumbnail column |

New rules use these tokens. The small fixed nudges already in `site.css` (0.15–0.6rem) only align
baselines inside a component; don't copy them into new components.

---

## 5. Layout

### The page grid

The masthead, `<main>` and the footer each carry `class="page"`, which sets up the same grid:

```css
.page {
	display: grid;
	grid-template-columns:
		[screen-start] minmax(2rem, 1fr)
		[page-start text-start] minmax(0, 56rem)
		[page-end] minmax(2rem, 1fr) [screen-end];
}
```

- The content column is **56rem** wide, centred, with gutters of at least 2rem (1.25rem at ≤768 px).
- Every direct child of a `.page` spans `text-start / page-end`. Children also carry the legacy class
  `l-text`; keep adding it so the markup stays uniform.
- Text blocks that run long are capped at `--measure` (42rem): index-page intros, the bio (44rem), notes,
  the reading list, CV lists and captions on project pages. Lists and headings still start at the left edge.

### Paper pages

On paper pages (`article.paper-page` with `header.paper-head`) the text fills the whole 56rem column, and
each figure and table is **centred at its own width** with its caption spanning it:

- An SVG figure is 42rem; a wide SVG (`.figure--wide`, 810 units) is 50rem.
- In an image grid (`.figure--grid` with `--cols` set on the figure), each image is 11.5rem.
- A table is 42rem.

### Breakpoints

| Width | What changes |
|---|---|
| ≤768 px | Gutters 1.25rem; root 15.5 px; smaller prose and subtitle sizes; figures fill the column |
| ≤600 px | The top bar becomes one row, the name and a Menu button that opens the links as a sheet (without scripts: two rows, the name above the five links); publication rows stack with the thumbnail on top; experience rows put the date above the entry |

SVG figures keep a minimum width of 36rem and scroll sideways on phones rather than shrinking their
text.

### Alignment

Everything is left aligned. The only things centred are display equations, figures and tables on paper
pages, and the column labels in an image grid.

---

## 6. Shared page parts

Every page shares the same head, top bar and footer. Copy them from `_templates/project-page.html`;
don't retype them.

### Head

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>[[Short title]] · [[Section]] · Shreyansh Modi</title>
<meta name="description" content="[[One line]]" />
<link rel="canonical" href="https://shrrynsh.github.io/[[path]]/" />
<meta property="og:type" content="website" />
<meta property="og:title" content="… same as <title> …" />
<meta property="og:description" content="… same as description …" />
<meta property="og:url" content="… same as canonical …" />
<meta name="color-scheme" content="light" />
<!-- four favicon links: favicon-32.png, favicon.png, favicon.ico, apple-touch-icon.png -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" />
<link rel="stylesheet" href="/assets/css/site.css?v=YYYY-MM-DDx" />
<script src="/assets/js/site.js?v=YYYY-MM-DDx" defer></script>
```

`assets/js/site.js` is the site's only script; it runs the top bar (below). It shares the stylesheet's
version string.

Titles follow one pattern:

- Homepage: `Shreyansh Modi`.
- Index pages: `Publications · Shreyansh Modi`.
- Detail pages: `[RE] UltraBreak · Projects · Shreyansh Modi`.

The stylesheet's `?v=` value must be identical on every page (see §16).

### Body start

```html
<a class="skip" href="#main">Skip to content</a>
<!-- Icons: Font Awesome Free … licence CC BY 4.0 … -->
```

### Top bar (`#masthead`)

- **A silver band** (`--bar`, `#ececef`): neutral, one step darker than the page, with a hairline on its
  lower edge. No blue anywhere in the bar.
- **While scrolling it stays put and keeps its shape.** Once the page has moved (`.is-scrolled`, set by
  `assets/js/site.js` past 4px), the solid silver fades into silver glass: `--bar-glass` over
  `blur(10px) saturate(180%)`, with a soft shadow below. Figures and lines of text passing under it show
  through as soft shapes. Rejected along the way (December 2026): a dark band turning to dark glass (the
  glass was hard to see), blue tints (mist, cobalt), and a band that lifted into a floating rounded pane
  ("looks off while reading").
- **On phones** (≤600 px) the bar is one row: the name on the left and a **Menu** button on the right
  (`--fs-md`, `--title`, a full-height tap target). Tapping it opens a solid silver sheet under the bar
  with the five links stacked as full-width rows (1.05rem, about 50px tall, hairlines between them,
  `--subtle`), the current one in `--ink` with a 2px `--ink` underline like the desktop tab line. While
  open, the button reads **Close**, the bar turns solid so bar and sheet are one surface, and the sheet
  fades in 0.18s from slightly above. Tapping outside, Escape (focus returns to the button) or Close shuts
  it; it also shuts on returning to a cached page. The bar does not hide on scroll. The menu layout sits
  behind `@media (max-width: 600px) and (scripting: enabled)`, so with scripts off phones get two rows:
  the name, then the five links spread across the width (smaller still at ≤350 px). Rejected
  (December 2026): the two-row bar with scripts on ("cluttered on phone").
- **Edges:** when the page bounces past its top or bottom (macOS, iOS), the canvas shows `--bar` in the
  upper half of the page and `--night` in the lower half (`html.near-end`, set by `site.js`), so the gap
  above the bar is silver and the gap below the footer is dark. The body is at least one screen tall
  (`display: flex`, `main` grows), so on short pages the footer still meets the bottom of the window.
  `html { scroll-padding-top }` makes anchor links land below the bar.
- **Sizes:** the name is 1.1rem/600 (1.05rem on phones), the links `--fs-md`; the band is about 3.4rem
  tall on desktop and 3.25rem (52px) on phones.
- The name sits on the left in `--ink`, the links on the right in `--subtle`.
- The current section is marked by a 2px `--ink` line on the band's lower edge, like a tab, with the link
  in `--ink` at weight 500. Hovering a link turns it `--ink` and grows a `--sep` line in the same place
  from left to right (in answer to the pointer only).
- On inner pages the name is the page's `<h1>`. On the homepage it is a `<p class="masthead-name">`,
  because the large name in the intro is the `<h1>` there.
- The nav has **five links, always in this order:** CV (`/shreyansh_modi_resume.pdf`), Publications,
  Projects, Experience, Writing.
- The current section gets `aria-current="page"`, which CSS draws as the line described above. Detail pages
  mark their parent section: a project page marks Projects, a paper page Publications, a note Writing.
- Each link keeps its inline Font Awesome SVG, which CSS hides.
- The Menu button sits between the name and the nav, and the nav carries `id="site-nav"`:

  ```html
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
  <nav id="site-nav" aria-label="Primary">
  ```

### Main

- Inner pages: `<main id="main" class="page inner-page">`.
- Homepage: `<main id="main" class="page">`.

### Breadcrumb (detail pages only)

```html
<p class="breadcrumb l-text"><a href="/projects/">Projects</a> <span aria-hidden="true">/</span> <span aria-current="page">Short title</span></p>
```

Notes have two levels: Writing / Reading List / title.

### Footer

- A dark band with six icon links, always in this order: Email, X, GitHub, LinkedIn, Google Scholar, ORCID.
- Each link has `aria-label` and `title`.
- Then `<p class="footer-copy">&copy; 2026 Shreyansh Modi</p>`. Update the year on every page at once.

---

## 7. Page types

Each type has one structure. Copy the closest existing page or template, and keep the section order.

### Homepage (`/`)

1. **Intro** (`#intro`):
   - the name (`#intro-title`, h1);
   - one subtitle line (`#intro-subtitle`);
   - a slash-separated contact row (`.socials`): Email / Scholar / GitHub / LinkedIn / X / ORCID;
   - the bio in `.intro-text`: one or two paragraphs, with `<b>` for the few names that matter.
   - There is no photo and no tagline.
2. `<hr class="home-hr">`
3. Sections in order:
   - Featured Publications (`#publications`)
   - Latest Updates (`#news`)
   - Selected Projects (`#projects`)
   - Experience & Education (`#experience`)

   Each section is a `section.feature` with a `.feature-head` that holds the two-tone title and, when there
   is an index page, a `.feature-more` link ("More publications"), then a one-line `.feature-text` intro.

### Publications (`/publications/`)

Every paper is one row (`.cover`): the thumbnail on the left, the text on the right.

```html
<li class="cover">
	<div class="cover-image"><a href="[[project page]]"><img src="/assets/img/papers/[[name]].webp" width="…" height="…" loading="lazy" alt="[[what the figure shows]]" /></a></div>
	<div class="cover-inner">
		<div class="cover-top">
			<h3 class="cover-title"><a href="[[arXiv]]" title="[[Full title]]">[[Short title]]</a></h3>
			<p class="cover-subtitle">[[The finding, in one line]]</p>
			<p class="cover-authors">A. Author, <b>S. Modi</b>, B. Author</p>
			<p class="cover-venue">[[Venue (Workshop)]]</p>
		</div>
		<div class="cover-links">
			<p class="pub-misc"><a href="[[arXiv]]">Paper</a> <a href="[[project page]]">Project Page</a> <a href="[[repo]]">Code</a></p>
		</div>
	</div>
</li>
```

- The **title links to arXiv** and the **thumbnail links to the project page**.
- Links always come in the order Paper / Project Page / Code.
- Authors are initials and surname, with your own name in `<b>`.
- The thumbnail is shown at 2:1 with `object-fit: contain` on white, inside a `--rule` border.

### Projects (`/projects/` and the homepage's Selected Projects)

Projects use the same row as publications (`ul.cover-wrapper`, `li.cover`): a 2:1 thumbnail on the left,
the text on the right, stacked with the thumbnail on top on phones.

```html
<li class="cover">
	<div class="cover-image"><a href="[[project page or repo]]"><img src="/assets/img/projects/[[slug]]/thumb.webp" width="880" height="440" loading="lazy" alt="[[what the thumbnail shows]]" /></a></div>
	<div class="cover-inner">
		<div class="cover-top">
			<h3 class="cover-title"><a href="[[project page or repo]]">[[Title]]</a></h3>
			<p class="cover-subtitle">[[The goal, in one or two sentences]]</p>
			<p class="cv-award">[[Optional: 4th place · Event]]</p>
			<p class="cover-meta">Jun 2026 – Aug 2026 · Topic, topic</p>
		</div>
		<div class="cover-links">
			<p class="pub-misc"><a href="[[project page]]">Project Page</a> <a href="[[repo]]">Code</a></p>
		</div>
	</div>
</li>
```

- The title and thumbnail link to the project page if there is one, otherwise to the repo. A project with
  no link has a plain title and an unlinked thumbnail, and no link row.
- **Thumbnails** are 880 × 440 WebP files at `assets/img/projects/<slug>/thumb.webp`. Use the project's own
  images where it has them, chosen to show the main point: two images side by side split by a 4px white
  gap (UltraBreak: the released image and what the model sees in training; counterfactual grounding: a
  photo and its counterfactual edit), or a 4 × 2 grid of the project's own outputs (Diffusion Models Beat
  GANs). An app is shown by a crop of its own screenshot, cut below the browser bar and tight to the
  main panel so its text stays readable (InVisionDX). A phone app's portrait screenshot is too narrow
  for 2:1: crop out its canvas and centre it at about 92% of the height on the app's own background
  colour (Adobe Photo Editor: the drawing's white canvas on the app's `#f7f7f7` workspace). A project whose only output is numbers is
  shown by its real results drawn as a plot in the style of §8: dots on a shared axis, the
  headline result in `--accent` and the rest in grey, values in text ink, drawn at 440 × 220 and
  rendered at 2× (HireSense: three resumes scored against one job description).
- **Never draw a made-up diagram as a thumbnail.** Schematic boxes and arrows look like clip-art beside
  real images, and were rejected. A project with nothing real to show has no image: keep an empty
  `<div class="cover-image"></div>` so its text stays in the text column on desktop (on phones the
  empty div is hidden). Ask the owner for a screenshot first.

### Experience (`/experience/`)

- **Experience & Education** uses `ul.cv-list.cv-list--xp`. Each row is a `.cv-date` and a `.cv-entry`
  holding a logo (`.cv-logo`, `alt=""`), `.cv-role`, `.cv-org` and an optional `.cv-description`.
- **Latest Updates** uses `ul.cv-list`: a short month and year (`Dec 2026`), then one sentence, newest first. Paper titles in it are `<i>` inside the
  link.
- Dates sit in their own column inside the text edge, never in the margin.

### Writing (`/writing/` and `/writing/reading-list/`)

- **Reading List:** grouped by topic (`.reading-topic`, accent, `--fs-sub`). Each `li.reading-item` holds a
  title linking to the paper, `.cover-authors`, `.cover-venue` and a `.pub-misc` row with "Notes".
  Items are divided by `--rule` hairlines.
- **Upcoming Posts:** a placeholder until there are posts.

### Paper notes (`/writing/notes/<slug>/`)

Copy `_templates/paper-note.html`.

- The header holds the topic (`.reading-topic`), the paper title linking to the paper (`.note-title`),
  the authors and the venue.
- The body sits at measure width in this order:
  - TL;DR (`.note-tldr`: a blue left rule, one or two sentences)
  - The problem
  - How they do it
  - Key findings (`.note-points`)
  - My take
- It ends with `.note-back`: "← Back to the reading list".

### Project pages (`/projects/<slug>/`)

Copy `_templates/project-page.html`. The examples are `projects/ultrabreak/` and
`projects/counterfactual-grounding/`. The source is the project's GitHub repo.

**Header** (`.note-head`):

- the title, exactly as on the Projects page;
- `.cover-authors` with your name in `<b>`;
- `.cover-venue` with the dates;
- `.pub-misc` with Code and, if there is one, Paper or Demo.

What the header leaves out:

- no intro (lede) line under the title;
- no affiliation next to your name;
- no mention of preprint plans.

**Body** (`article.note.project-page`): `h3.note-label` sections in this order. Leave out any that
don't apply, but don't reorder them.

1. Abstract
2. Background
3. Method (or Reproduction setup)
4. Setup
5. Results, with `h4` subheads
6. Discussion
7. Limitations
8. Resources
9. References

Within the sections:

- Figures are `.figure.figure--wide`: SVGs 810 units wide, shown at 50rem.
- Results include a `.data-table`.
- Security work adds a `.note-caution` line ("This study is defensive research. No model outputs are shown
  on this page.") and never shows harmful outputs.
- The page ends with `.note-back`.

### Paper pages (`/publications/<slug>/`, accepted papers)

The example is `publications/perceptual-editing/`; copy it. These are ordered like a project page, not
like the paper.

**Header** (`.note-head.paper-head`):

- the full paper title;
- the authors, with your name in `<b>` and an equal-contribution note if it applies;
- the venue, linked to the workshop or conference;
- a `.pub-misc` row: Paper / Code / BibTeX (the last links to `#bibtex`).

**Body** (`article.note.project-page.paper-page`), in this order:

1. A **teaser figure**: real samples in a `.compare` grid, baseline row over ours.
2. **Three key points** (`ul.note-points.key-points`). Each is a bold one-line claim followed by one
   sentence with the numbers.
3. **Abstract.** Short, in plain words; not the paper's abstract pasted in.
4. **Method**, told through one or two concept diagrams and the key equations.
5. **Setup**, as a table.
6. **Results**, **Analysis** and **Ablations**, each made of claim-style `h4` subheads with a figure or
   table under each.
7. **Discussion** and **Limitations.**
8. **Resources:**
   - a link list: Paper, Code, pretrained models;
   - a table mapping each part of the paper to its folder in the repo;
   - the authors' BibTeX under a `.cite-label` with `id="bibtex"`.
9. **References.**

Link the page from the publication entry as "Project Page", and from the thumbnail.

### Other pages

- **404** (`404.html`): the full page shell with one "Page not found" section and a link home.
- **Redirects** for moved pages: a `<meta http-equiv="refresh">` page carrying the site CSS, `noindex` and
  a canonical link (see `blogs/index.html`), or a Jekyll page with `layout: redirect`
  (`_layouts/redirect.html`).

---

## 8. Figures

Figures should look like the figures in a good paper, drawn in the site's colours. They should not look
like a dashboard or a slide.

### Kinds

- **Image grids** (`.compare`): real samples from the paper, side by side.
- **Plots:** redrawn as inline SVG from the paper's data. No PNG charts, and no screenshots of plots.
- **Concept diagrams:** inline SVG, each showing **one idea**.

### Markup

```html
<figure class="figure">                 <!-- add figure--wide for 810-unit SVGs, figure--grid for image grids -->
	<div class="figure-body">
		<svg viewBox="0 0 672 236" role="img" aria-label="[[Full description of what the figure shows]]"> … </svg>
	</div>
	<figcaption class="figure-caption"><b>Figure 3. One-sentence takeaway.</b> What is shown and how to read it. Paper Fig. 2.</figcaption>
</figure>
```

### Sizes

| Where | SVG width (units) | Shown at | Text sizes in the SVG |
|---|---|---|---|
| Paper pages | 672 | 42rem (1 unit = 1 px at 16 px root) | labels 12, ticks 11, small notes 10.5 |
| Project pages (`.figure--wide`) | 810 | 50rem | labels 12.2, ticks 11.2, small notes 10–10.6 |

- Only the height changes from figure to figure. Make it just tall enough that nothing is clipped.
- Image grids: `<figure class="figure figure--grid" style="--cols: 3">`. Each cell is 11.5rem and square
  (`object-fit: cover`). Column labels go in `.compare-head`. A row label goes in `.compare-row`, on its
  own line above its row.

### Captions

- Format: `<b>Figure N. Takeaway.</b>` (the point of the figure, not its topic), then what is shown and how
  to read it. On paper pages, end with `Paper Fig. N.`
- Figures are numbered in order down the page; tables are numbered separately.
- Captions are `--fs-sm` muted. On project pages they sit at measure width; on paper pages they span the
  figure.

### Drawing rules

**Colours inside SVGs:**

- `#2a2d33` (= `--title`): axes, lines, frames and labels.
- `#414141`: secondary labels.
- `#686d75`: notes and guide lines.
- `#2b6cc4`: **only** for "ours" or the one key quantity.
- `#b3b8c0`: baselines and other series.
- `#d5d9df`, `#eef1f5`: light strokes and the occasional shaded region.
- `#ffffff`: fills.

**Text:**

- Weight 400 only. No bold labels in figures.
- Sentence case. Axis titles state the quantity and its unit.

**Strokes:**

- 1 for axes and most lines; about 1.8 for data lines; 0.8 for image frames.
- Dashes `5 3` for reference lines; dots `2 3` for guide and drop lines.

**Plots:**

- Axes on the left and bottom only (an L), with ticks of about 4 px pointing outward.
- No gridlines, no background panels, no frame around the plot or the legend.
- The legend is a short line sample next to plain text. Label series directly where there is room.
- Print a value only where it helps the reader, such as the one number the caption cites; not on every bar
  or point.
- Mark panels (a), (b), (c).
- Log axes show powers (10⁻⁴, 10⁻³, 10⁻²) with minor ticks.
- A reference value is a thin dashed line with a plain label (e.g. ρ = 1).

**Diagrams** draw a method's objects the way papers do:

- images as thin-framed thumbnails, using the paper's real images where possible;
- an encoder as a trapezoid;
- a latent space as a plane drawn in perspective;
- vectors as arrows;
- a difference as a brace with its label.

Use a handful of labels in the paper's notation. Show no network internals (no U-Net anatomy, skip
connections or feature-map glyphs) and no point clouds.

**Maths in SVGs:**

- Latin symbols in italics (`<tspan font-style="italic">h</tspan>`); Greek upright (ε, ρ, η, ω).
- Subscripts are smaller and lowered.
- Use the real prime ′ and minus −.

**Arrowheads:** define markers inside each SVG with ids prefixed by the figure (`fig3-ah`), so ids stay
unique on the page.

**Accessibility:** `role="img"` and an `aria-label` that describes the whole figure, including what the
braces and colours mean.

Avoid:

- rounded cards or boxes with bold titles;
- flowcharts made of chains of boxes;
- legend chips (coloured squares) for lines;
- icons, emoji, shadows, gradients;
- more than one accent colour;
- dashboard bar charts with values on every bar.

The SVGs were drawn with small Python scripts kept outside the repo. Edit the SVG in place, or regenerate
it and paste it into `.figure-body`. Either way, keep the rules above.

---

## 9. Tables

```html
<div class="table-wrap">
	<table class="data-table">
		<caption><b>Table 2.</b> What the table shows; lower is better for FID.</caption>
		<thead><tr><th scope="col">Method</th><th scope="col" class="num">FID ↓</th></tr></thead>
		<tbody>
			<tr class="is-ref"><td>Reference row</td><td class="num">12.4</td></tr>
			<tr><td>Ours</td><td class="num">10.7</td></tr>
		</tbody>
	</table>
</div>
```

- The caption goes on top: `<b>Table N.</b>` then a sentence. Say in the caption or the header which
  direction is better.
- Horizontal rules only: `--sep` above and below the header row, `--rule` between rows. No vertical lines,
  no zebra stripes, no fills, no bold in cells.
- `.num` for numbers: right aligned, tabular figures, no wrapping.
- `.is-ref` for a baseline or reference row (italic, muted).
- `.is-cont` indents a row that continues the one above.
- On paper pages, tables are centred at 42rem. On phones, `.table-wrap` scrolls sideways.

---

## 10. Equations

```html
<p class="equation">ε<sub><i>w</i></sub>&nbsp;=&nbsp;ε + <i>w</i> (ε − ε<sub>patch</sub>)</p>
```

- Display equations sit on their own line, centred, in `--title`, inside a `.note-section`.
- Latin variables are `<i>`; Greek letters, numbers and word subscripts (patch, cf) are upright. Use
  `<sub>`/`<sup>`, the real minus −, prime ′ and ×, and `&nbsp;` around `=`.
- Introduce each equation in the sentence before it and explain every symbol after it. Use the same
  notation in the prose, the equations and the figures.

---

## 11. Images

- **Format: WebP only.** `.gitignore` blocks PNG, JPEG and PDF everywhere except the favicons and the
  résumé.
- **Folders:**
  - `assets/img/papers/` holds publication thumbnails, and `assets/img/papers/<slug>/` a paper page's
    images.
  - `assets/img/projects/<slug>/` holds a project page's images.
  - `assets/img/logos/` holds CV logos.
- Every `<img>` has `width` and `height` set to its pixel size, and `loading="lazy"`, except an image in the
  first screen (the teaser).
- Export at about twice the display size. A grid cell is 184 px, so export it at about 400 px.
- Alt text describes what the image shows ("The same sample with our guidance: sharper hair and eyes.").
  Logos are decorative: `alt=""`.
- Images are never cropped into circles and never given shadows or rounded corners. Thumbnails get the
  `--rule` border; grid images get none.
- Delete any image that is no longer used.

---

## 12. Links and citations

- Links are `--accent` text. Links inside prose, the CV lists and captions also get a faint `#c4d4ec`
  underline, so they don't rely on colour alone. All links open in the same tab (no `target="_blank"`).
- **Link only where it is needed:** citations, the paper and the code. Don't link model names, datasets,
  libraries or repo files in the prose; collect those under **Resources**.
- **In-text citations** take the form `(<a href="#ref-key">Author et&nbsp;al., Year</a>)`, with several
  separated by semicolons. Use "and" for two authors: `(Ho and Salimans, 2022)`.
- **References** (`ol.refs`, with `id="ref-key"` on each `li`):
  - Order them alphabetically by first author.
  - Format: `Surname, I., Surname, I. et al. (Year). <a href="…">Title</a>. <i>Venue</i>.`
  - CSS gives them a hanging indent, and the cited entry gets a blue dot when it is jumped to.
  - Every reference is cited, and every citation has a reference.
- **Link rows** (`.pub-misc`) use these labels:
  - Paper / Project Page / Code on publication entries;
  - Code / Paper or Demo on project pages;
  - Paper / Code / BibTeX on paper pages;
  - Notes on reading-list items.
- **Repos:** each paper's GitHub README carries a "Project Page" badge linking back to its page here.

---

## 13. Writing

### Voice

- Write plain, simple academic English in full sentences. Each paragraph should lead into the next.
- A detail page reads like a short paper written for a curious colleague: not slide bullets, not a notes
  dump, and not the paper reworded section by section.
- Cover every main finding, with its numbers and units: "FID improves by 6.1 to 13.9%". Use "to" for ranges
  in prose and the en dash for dates.
- Say what was done and what was found, then what it means and where it stops. Limitations get their own
  section.

### Avoid

- Hype words: novel, groundbreaking, cutting-edge, leverage, delve, seamless, robust (unless measured).
- Emoji and exclamation marks.
- Rhetorical questions as headings.

### Headings

- `h3.note-label` uses the standard section names listed in §7.
- `h4` subheads state the finding as a claim: "Guidance edits cleanly where patching damages the image",
  not "Results on faces".
- Never use filler headings such as "Main findings", "Key takeaways", "What this means", "Overview" or
  "Introduction" (the paper-note template's "Key findings" is the one fixed exception).

### Names and dates

- Your name in author lists is `<b>Shreyansh Modi</b>` (`<b>S. Modi</b>` in short lists). No affiliation
  next to it.
- Month names are abbreviated in dates: `Jun 2026 – Aug 2026`.

### Section intros

Each `.feature-text` is one short sentence saying what the section holds.

---

## 14. Accessibility

- `<html lang="en">`; a skip link to `#main`; landmarks (`header`, `nav aria-label="Primary"`, `main`,
  `footer`).
- Sections carry `aria-labelledby` pointing at their heading's id.
- Use `aria-current="page"` in the nav and the breadcrumb.
- Focus is a 2 px accent outline (`:focus-visible`). Don't remove it.
- `prefers-reduced-motion` turns off every transition. Don't add animation.
- Icon-only links (footer) have `aria-label` and `title`. Purely decorative SVG icons are hidden.
- Figures: `role="img"` plus a full `aria-label`. Images: descriptive `alt`. Tables: `<caption>` and
  `scope="col"`.
- Text contrast stays at or above `--muted` on `--bg` (5.2:1).

---

## 15. Rejected directions

These were tried and rejected. Don't bring them back unless explicitly asked.

**Layout and decoration**

- Rounded pills, boxes and cards around items; the same boxes with square corners.
- A hairline "index" with numbered links and monospace uppercase labels.
- A corner-bracket "detection box" motif around the portrait or other elements.
- A portrait photo in any position: circular crop, a right column beside the bio, beside the name at any
  size. The homepage has no photo.
- Dates hanging in the left margin of CV lists. There is one left margin for everything.
- A serif display face or a second typeface.
- Any second accent colour, colour-coded tags, or decorative motion.

**Detail pages**

- An intro (lede) line in grey under the title of a project or paper page.
- A dense notes-dump version of a project page.
- A compact version with "Main findings"/"What this means" headings.
- A paper page that follows the paper section by section ("like reading the paper in another form").
- Figures wider than the text with labels in a side gutter. Over-large paper images.

**Figures**

- Box-and-arrow concept diagrams that are too basic.
- Over-detailed diagrams (U-Net anatomy, skip connections, feature-map glyphs, point clouds in h-space).
- Charts in an "AI-generated" or dashboard style: rounded cards, legend chips, bold UI labels, gridlines,
  shaded panels, values on every point. HTML bar charts.

**Sections**

- The Know Me section (/know-me/, cinema and music pages) was removed on 2026-12-17.

---

## 16. Workflow

### Files

- Pages are hand-written static HTML, one `index.html` per folder.
- Jekyll builds them as they are. `_layouts/` is used only by the redirect pages (`about.md`, the old
  `_posts/`) and the feed (`atom.xml`).
- `_templates/` holds the page templates and is not published.
- `_config.yml` excludes working files (`design-notes.md`, `DESIGN.md`). Add any new working file there.

### After changing `site.css`

Bump the cache-busting version on every page in one go, so no page keeps the old stylesheet. Two files
(`404.html`, `_layouts/redirect.html`) write the link through Jekyll as
`{{ '/assets/css/site.css' | relative_url }}?v=…`, so replace the version string itself, not the whole URL:

```sh
git grep -l 'v=OLD' -- '*.html' | xargs sed -i '' 's/v=OLD/v=NEW/g'
git grep -h -o 'site.css[^"]*v=[0-9a-z-]*' -- '*.html' | sed 's/.*v=//' | sort | uniq -c   # must print one line
```

Versions follow the form `YYYY-MM-DD` plus a letter for repeat changes on the same day (`2026-12-17a`).

### Preview

- Run `python3 -m http.server 4000 --bind 127.0.0.1` from the repo root and open http://127.0.0.1:4000/.
  This works because every page is static. Alternatively, run `bundle exec jekyll serve`.
- Look at each changed page at about 1440 px and at 390 px. Check figures at 2× zoom for clipped text.

### Checks before committing

- Tags are balanced and no `id` appears twice on a page (watch SVG marker ids).
- Every `#ref-…` citation has its reference and every reference is cited; every `href="#…"` has a target.
- Every image path exists, and no image in `assets/img/` is unused.
- There is a single `site.css?v=` value across the site.
- Every page has the same nav (five links, same order) and the same footer.

### Deploy

Pushing to `main` runs `.github/workflows/jekyll.yml`, which builds with Jekyll and deploys to GitHub
Pages. Commits are authored as Shreyansh Modi alone, with no co-author trailers.

---

## 17. Checklist for a new page

- [ ] Started from a template or the closest existing page of the same type (§7).
- [ ] Head copied in full: title pattern, description, canonical, og tags, favicons, fonts, the current
      CSS version.
- [ ] Top bar with the five nav links and the right `aria-current`; the breadcrumb on detail pages.
- [ ] Only tokens and existing classes used; no inline colours or sizes (except `--cols` on image grids).
- [ ] Sections in the standard order with the standard names; `h4`s written as claims.
- [ ] Figures follow §8; captions open with a bold takeaway; figures and tables are numbered.
- [ ] Links only where needed; citations resolve; References complete.
- [ ] Images are WebP, with width/height, lazy loading and alt text, in the right folder.
- [ ] Linked from its index page (and the homepage, if it is featured).
- [ ] Checked at desktop and phone widths; the checks in §16 pass.
- [ ] The footer is identical to every other page.
