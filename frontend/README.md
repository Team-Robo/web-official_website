# Team Robo@EEE — Website

Front-end for the Team Robo@EEE website (NTU School of Electrical and Electronic Engineering).
It contains the pages **Home**, **About**, **Competitions** (plus a page per competition), **Technology** (an overview, plus **Hardware** and **Software** pages), **Publications**, **Team**, **Sponsors**, **Join Us** and **Blog**, built from the team's Figma design.

## Getting started

Requires Node.js 20+ and Yarn.

```bash
yarn install     # install dependencies
yarn dev         # start the dev server (http://localhost:5173)
yarn build       # type-check + production build into dist/, one HTML file per page
yarn preview     # preview the production build
yarn lint        # run ESLint
yarn indexnow    # after a deployment: tell Bing which pages exist (tools/indexnow.mjs)
```

The Team page loads its members from the backend API (`../backend`), so start that too (`cd ../backend && yarn dev`). See "Team members" below.

## Tech stack

| Tool | Version | What it's used for |
|---|---|---|
| [Vite](https://vite.dev) | 8 | Dev server with hot reload, production bundler |
| [React](https://react.dev) | 19 | UI components |
| [TypeScript](https://www.typescriptlang.org) | 6 | Type safety (`.tsx` / `.ts` files) |
| [React Compiler](https://react.dev/learn/react-compiler) | 1 | Automatic memoization, via `@rolldown/plugin-babel` |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility classes for layout and spacing, via `@tailwindcss/vite` |
| [ESLint](https://eslint.org) | 10 | Linting, with React Hooks and React Refresh rules |
| Google Fonts | — | Unbounded, Geist, Geist Mono (our own copies, `src/styles/fonts.css`) |

There is no router library. `src/routes.ts` maps each path to its page, and nav links are plain `<a href>`, so each click is a full page load.

### How pages are built

`yarn build` writes one finished HTML file per route (`tools/prerender.mjs`, using `src/entry-server.tsx`), because most AI crawlers don't run JavaScript. React then attaches to that HTML in the browser. The build also writes `sitemap.xml` and `404.html`, and fetches the public member list from `VITE_API_URL` so the names are in the Team page.

Because pages are also drawn during the build, **don't read `window`, `document` or the current date while rendering**. Use an effect, or `useMediaQuery` / `useWantsStill` in `utils/media.ts`.

To add a page:

1. Create `src/pages/XxxPage.tsx` and add it to `routes` in `src/routes.ts`.
2. Add its title and description to `src/data/seo.ts` (the build fails without them).
3. Link it from `navLinks` in `src/data/site.ts`, and add its keywords to `src/data/searchIndex.ts`.

To add a technical guide, add an entry to `src/data/guides.ts` instead of steps 1 and 2, with a source for every fact.

> `vercel.json` serves `/team` from `team.html`, redirects old addresses and returns a real 404 for unknown ones. `yarn preview` doesn't apply those redirects.

## Project structure

```
Robo@EEE-web/
├── index.html              # HTML shell, favicon
├── vite.config.ts          # Vite plugins: React, React Compiler, Tailwind
├── public/
│   ├── favicon.jpg         # favicon (small copy of the logo)
│   ├── logo.jpg            # Full-size logo, for search engines
│   ├── share.jpg           # picture shown when a page is shared (1200 × 630)
│   └── robots.txt          # which crawlers may read the site (all of them)
└── src/
    ├── main.tsx            # React entry point
    ├── App.tsx             # Shared layout (header/footer) around the current page
    ├── routes.ts           # Path → page
    ├── entry-server.tsx    # Draws the pages during the build
    ├── index.css           # Tailwind import + maps CSS tokens to Tailwind classes
    ├── styles/
    │   ├── fonts.css       # The font files (src/assets/fonts/)
    │   ├── theme.css       # Design tokens: colours, fonts, font sizes, layout sizes
    │   └── components.css  # Custom CSS classes too complex for inline Tailwind
    ├── data/
    │   ├── site.ts         # All page text (see "Editing content")
    │   ├── teamMembers.ts  # Loads the Team page's people from the backend (see "Team members")
    │   ├── guides.ts       # The technical guides, with their sources
    │   ├── seo.ts          # Each page's title and description for search engines
    │   ├── structuredData.ts # Schema.org data, made from the files above
    │   └── searchIndex.ts  # What each page can be found by in the header search
    ├── utils/
    │   ├── assets.ts       # byFileName() — look up a glob-imported image by its file name
    │   ├── api.ts          # getJson() — GET request to the backend API
    │   └── cloudinary.ts   # getOptimizedImageUrl() / getOptimizedImageSrcSet() — Cloudinary delivery settings
    ├── pages/              # One file per route; each just stacks that page's sections
    │   ├── HomePage.tsx · CompetitionsPage.tsx · TechnologyPage.tsx · TechnologyHardwarePage.tsx · TechnologySoftwarePage.tsx
    │   ├── TeamPage.tsx · SponsorsPage.tsx · JoinPage.tsx · NewsPage.tsx
    │   └── CompetitionEventPage.tsx  # One page per competition in the header dropdown ("coming soon" for now)
    ├── components/
    │   ├── Header.tsx      # Shared by every page
    │   ├── SearchBox.tsx   # Header search with page suggestions
    │   ├── Footer.tsx
    │   ├── Reveal.tsx      # Fades a block in when scrolled to (see "Animations")
    │   ├── PageHero.tsx    # Eyebrow + title (+ description) block at the top of inner pages
    │   ├── SocialIcon.tsx  # Inline SVG icons (email, Instagram, LinkedIn, GitHub, website)
    │   ├── home/           # FilmHero, Benchmarks, SkillsStory (+ viz/: its pictures), CompetitionTiles, OpenSource, People
    │   ├── about/          # The About page's parts: the team's story and Our Approach
    │   ├── competitions/   # Track (one competition track), Milestones
    │   ├── technology/     # Deployments
    │   ├── team/           # Members (year list + department tabs, advisors included + member cards)
    │   ├── robot/          # RobotViewer (3D model with poster fallback), RobotViewerCanvas (three.js, own chunk)
    │   ├── sponsors/       # Supporters, PartnerCard, PartnerCta
    │   ├── join/           # ApplyCta, Faq
    │   └── news/           # Stories, InstagramFeed
    └── assets/
        ├── logo.jpg        # Small copy of the logo (footer)
        ├── logo-mark.webp  # Logo artwork on a transparent background — used on the see-through header
        └── <page>/         # Demo images, one folder per page, named by position (see "Images")
```

Rule of thumb: a component used by **one** page goes in that page's folder; a component used by **several** pages stays directly in `components/`.

## Styling conventions

### Where each kind of style lives

| What | Where | Example |
|---|---|---|
| Colours, fonts, font sizes | `src/styles/theme.css` (CSS variables) | `--color-primary: #00e5ff;` |
| Complex styles (hover states, animations, pseudo-selectors, media queries) | `src/styles/components.css` | `.btn`, `.menu-toggle`, `.hero-media` |
| The Home page's own sections | `src/styles/home.css` | `.film-hero`, `.story`, `.photo-tile` |
| Simple layout and spacing | Tailwind classes in the JSX | `flex items-center gap-[24px]` |

### Rules

- **Write spacing and sizes in pixels** with Tailwind's arbitrary values, so they match Figma directly:
  `h-[64px]`, `gap-[24px]`, `mt-[32px]`, `max-w-[520px]` — not `h-16`, `gap-6`.
- **Use the design tokens for colours and font sizes**, not hard-coded values:
  `text-ink`, `bg-footer`, `text-primary`, `text-h2`, `text-eyebrow`.
  To change a colour or size across the whole site, edit `theme.css` only.
- **Responsive design is mobile-first.** Unprefixed classes apply to every screen; prefixed classes apply from that width up:

  | Prefix | Min width |
  |---|---|
  | `sm:` | 640px |
  | `md:` | 768px |
  | `lg:` | 1024px |
  | `xl:` | 1280px |
  | `min-[1440px]:` | 1440px (custom) |

- **Use `.page-container`** on every section. It centres content at a max of 1280px with side gutters of 16px (mobile), 32px (≥768px) and 80px (≥1280px), matching the 1440px Figma frame.
- **Sections alternate between the page colour and a slightly lighter band** (`section-alt`) so each one reads as its own block. This happens automatically for every `<section>` a page puts directly inside `<main>` (the rule is at the top of `components.css`), so:
  - give every section the `section-pad` class, the shared space above and below (`--section-space` in `theme.css`);
  - `<main>` has `overflow-x-clip` to trim the grey where it runs past the screen edges. Don't change it to `overflow-hidden`, which breaks the sticky header;
  - a section that is only sometimes shown flips the colours of the sections after it, so keep sections in place even while their data loads;
  - to keep a section on the page colour and out of the count, so it reads as part of the section above, give it `className="section-plain"` (Technology's Robot Deployments, which follows straight on from the page title).
- The Home page is the exception: its sections set their own background (`home-section`, `home-section--black` / `--alt` / `--light` in `home.css`).
- `components.css` is imported into Tailwind's `components` layer, so a Tailwind class on an element always overrides the shared class.

### How design tokens become Tailwind classes

1. Define the value in `theme.css`: `--color-ink: #111827;`
2. Map it in the `@theme inline` block of `index.css`: `--color-ink: var(--color-ink);`
3. Tailwind generates `text-ink`, `bg-ink`, `border-ink`, …

The same applies to fonts (`--font-display` → `font-display`) and font sizes (`--fs-h2` → `text-h2`).
Responsive font sizes are set with `@media` blocks at the bottom of `theme.css`.

### Colours

The site is **dark**, taken from the logo: **cyan** artwork with **silver** shading on **black**. All values live in `theme.css`.

| Token | Value | Used for |
|---|---|---|
| `logo-cyan` / `primary` | `#00f5ff` | Main buttons (with black text), selected Team tab, glows, focus rings, text selection |
| `logo-black` / `footer` | `#000000` | Header and footer, letter tiles |
| `primary-dark` | `#2bd9e1` | Accent text: tagline, active nav link, labels |
| `primary-soft` | `#0c2628` | Dark cyan tint backgrounds (hover, selected year, badges) |
| `header`, `header-*` | `#000000` + dark greys | The black header (same black as the logo, so the logo artwork sits straight on it) and its dropdown, search box and mobile menu |
| `page` | `#0a0a0a` | Page background |
| `surface`, `surface-soft`, `surface-alt` | `#1e1e1e`, `#1a1a1a`, `#2a2a2a` | Cards and panels, a step lighter than the page |
| `ink` | `#f5f5f5` | Headings |
| `body` | `#c2c2c2` | Paragraph text |
| `muted` | `#8f8f8f` | Labels, captions |
| `line` / `line-strong` | `#2a2a2a` / `#555555` | Borders, dividers / borders that need to stand out (Team tabs) |
| `section-alt` | `#161616` | Background of every other page section |


### Fonts

| Token | Font | Used for |
|---|---|---|
| `font-display` | Unbounded | Headings (via `.display-heading`) |
| `font-body` | Geist | Body text (default on `<body>`) |
| `font-code` | Geist Mono | Small uppercase labels (via `.eyebrow`) |

## Responsive layout notes

- **Header:** black, with the cropped logo artwork (`logo-mark.webp`) at 56px tall (44px on phones). Full nav (8 links) + search from 1024px; from 640px the search sits next to the hamburger button. On these sizes the search is a magnifier icon that opens into the box on hover, click/tap or keyboard focus (its full width is reserved, so the links don't move). On phones a full search box is at the top of the hamburger menu (menu closes on link click or Esc).
- **Hero:** text and photo sit side by side from 1024px; below that the photo stacks under the text at full width in a 4:3 frame.
  The image column grows 420px → 480px → 520px at 1024 / 1280 / 1440px.
- **Hero title width:** "ROBO@EEE" is 7.09 × the font size wide in Unbounded 700 and cannot wrap. If you change the hero font size, weight or letter-spacing, make sure the text column stays at least `7.09 × font size + ~20px` (the extra covers the desktop scrollbar).
- **Footer:** centred and stacked below 1024px; split left/right in 3 columns from 1024px.

## Animations

Blocks fade up into place **once**, the first time they are scrolled to, with the `Reveal` component (`components/Reveal.tsx`, styled by `[data-reveal]` in `components.css`). There is no animation library.

```tsx
{items.map((item, index) => (
  <Reveal as="article" key={item.id} className="tech-card" delay={index * 100}>…</Reveal>
))}
```

- Use it on cards, photos and Home page section heads; not on a page's `<section>` itself, whose background would fade in with it.
- Blocks already on screen when the page opens never animate, and "reduce motion" visitors see everything straight away.

The Home page has two scroll effects of its own:

- **Film** (`FilmHero.tsx`): grows to the full width of the screen. Captions and speed labels are in `filmShots` (`data/home.ts`); keep them in step with the film if it is re-cut.
- **One Robot, Four Skills** (`SkillsStory.tsx`): from 1024px the pictures stay put while the text scrolls past. The map and the grasp are drawn on a canvas from the robot's own recordings (`assets/home/nav.json`, `grasp.json`), loaded only when nearly on screen.

With "reduce motion" or data saving on, the film waits for its play button and the pictures show their last frame.

## Editing content

Links used in several places live in `src/data/links.ts`: the team email, Instagram, LinkedIn, the GitHub organisation (`githubRepo('name')` for one of its repositories), the software release portal, and the BARN Challenge organisers' pages per year (`barnResultsUrl(2026)`, `barnPaperUrl(2026)`, `barnChallengeUrl(2026)`). Change a link there and every page using it follows. Links that appear only once (a person's LinkedIn, a sponsor's website) stay next to their content in `site.ts`.

Most page text lives in `src/data/site.ts`:

- `navLinks` — header page links (`children` = a hover dropdown under the link: the events under Competitions, Hardware, Software and Publications under Technology; the parent stays highlighted on those pages); `footerLinks` — the page links in the footer (Home, Team, Competitions, Technology)
- `competitionEvents` — the header's Competitions dropdown, upcoming competition first, then newest first: `name`, `href` (its page URL, a route is created automatically) and `comingSoon` (shows a placeholder page until the page is written)
- Header search: page descriptions and extra keywords live in `src/data/searchIndex.ts`. Every page linked from the header is searchable, dropdown pages included (e.g. each competition), so new pages are found automatically once they're in `navLinks`; in development, the browser console warns about any page that isn't. If the query matches a page name, only page names are shown ("home" → Home, "i" → ICRA BARN 2026/2025/2024). Otherwise, with 3+ letters, content keywords are searched (robots, news titles, … are pulled from `site.ts` automatically; member names aren't, since they come from the backend). Matching is by word start, so "ace" doesn't match "placements"
- `contactLinks` — footer social icons (`icon`, `label` for the tooltip, `href`)
- `data/home.ts` (a separate file) — the Home page's own text, the **member count** (`memberCount`, check every semester) and the repository counts
- `barnHistory` — BARN Challenge results per year, newest first, shown as the achievement cards (`benchmarks`) on Home and Competitions
- `publications` — Publications page, newest first
- `softwarePortal` — the software release portal's intro text (Technology → Software and RoboCup@Home pages)
- `platforms` — robot deployments (Technology → Hardware, incl. `label` and `specs`)
- `teamDepartments` — Team page department tabs (Leads, Software, Hardware, …, Members, Advisors): name + one-line description. `academicYears` — the row of years and which tabs each year has (earlier years: Leads, Members, Advisors). The people are in the database (see "Team members")
- `applyUrl`, `faqs` — Join Us page
- `stories` — Blog page: the first is shown large, the others in a row under it; each links to a page of the site (`photo` is imported at the top of the file)
- `corePartners` (the "Collaboration" tiles; logos: `partner-N` by position, `mark` shows if there's no logo; optional `href` makes the logo and name links), `sponsors` (logos: `sponsor-N` by position; optional `href` makes the card a link) — Sponsors page (the buttons email the team, `teamEmail` in `links.ts`)
- `robocupChallenges` — the RoboCup@Home challenges under its photos on Competitions
- `milestones` — Competitions roadmap
- `teamStory` — About page, one photo per stage, oldest first

To add a new social icon, add an entry to `contactLinks` and draw its SVG in `SocialIcon.tsx`.

## Team members

The Team page's advisors and members come from the backend (`GET /api/team-members`, MongoDB), with photos on Cloudinary. They are added and edited through the backend, not in this project: see `../backend/README.md`. The current roster is in `../backend/seed/teamMembers.data.js`.

- Each person has one entry per department per academic year. Department leads have one in `leads` and one in their own department. Advisors use the department `advisors` and appear in the last tab, "Advisors". Earlier years use just `leads`, `members` and `advisors`.
- The row of years lists `academicYears` (in `site.ts`) plus any other year found in the data, newest first. A year's `name` must match the members' `year` exactly (e.g. `AY26/27 Sem 1`).
- No photo, or one that fails to load → the person’s initials (`MemberCard.tsx`). `/team?year=…&dept=…` links straight to a tab. The GitHub, LinkedIn and website icons only show for the links a person has (`MemberLinks.tsx`).
- Photos are cropped around the face and sized per screen by Cloudinary (`getOptimizedImageUrl()` in `utils/cloudinary.ts`), so any photo shape works.
- The roster loads early: every page fetches it once the page has loaded and the browser is idle, or straight away when someone points at a Team link (`prefetchTeamMembers()` in `data/teamMembers.ts`). The API lets browsers reuse it for a minute, so the Team page usually gets it from the browser cache and its photos start loading at once. `index.html` also preconnects to Cloudinary, and `vite.config.ts` adds a preconnect to the API.
- The API address is `http://localhost:5000/api` in development. **For the deployed site, set `VITE_API_URL`** (e.g. in Vercel → Settings → Environment Variables) to the deployed backend's URL. Without it, the deployed Team page shows "The member list couldn't be loaded". The backend's `CLIENT_ORIGIN` must also include the site's URL.

## 3D robot viewers (in-house robot, Galaxea R1, Clearpath Jackal, SO-101)

On the Technology → Hardware page (`/technology/hardware`), all four robot rows show interactive 3D models (drag to rotate, scroll or pinch to zoom) instead of photos: `components/robot/RobotViewer.tsx`, reusable for other robots via `data/robots.ts` (model file, starting view, credit).

- **One model file per robot**, already posed, coloured and standing on the floor, built by a script in `tools/` (shared parts: `tools/robot-model.mjs`, and `tools/urdf.mjs` for robots with a URDF). The pose and the colour of each part are set in those scripts.
  - `public/models/r1/r1.glb` (~0.45 MB, ~148k triangles) from Galaxea's URDF + STL files: put the source in `tools/r1-source/` (git-ignored; see the comment at the top of `tools/build-r1-assets.mjs`) and run `yarn build:r1`.
  - `public/models/jackal/jackal.glb` (~0.2 MB, ~73k triangles) from Clearpath's STEP model ([Jackal integration page](https://docs.clearpathrobotics.com/docs_robots/outdoor_robots/jackal/integration_jackal/), "Download STEP Model Of The Robot"), with the team's Hokuyo UST-10LX lidar on the front accessory mount (mesh and mount position from Clearpath's BSD-licensed [jackal_description](https://github.com/jackal/jackal/tree/noetic-devel/jackal_description)). Save both files in `tools/jackal-source/` (git-ignored; links at the top of `tools/build-jackal-assets.mjs`) and run `yarn build:jackal` (about a minute; uses `occt-import-js`, a dev dependency, to read STEP).
  - `public/models/inhouse/inhouse.glb` (~0.5 MB, ~172k triangles) from the team's own SolidWorks assembly, `robo_main.STEP` (~470 MB, git-ignored; at the repo root or in `tools/inhouse-source/`). That file is too big for `occt-import-js`, so `tools/step-to-parts.py` converts it first with native OpenCascade (Python: `python -m pip install cadquery-ocp`, about 7 minutes, cached in `tools/inhouse-source/robo_main.parts.*` until the STEP file changes; without the STEP file, `yarn build:inhouse` reuses that cache). Then run `yarn build:inhouse` (set `PYTHON` if needed). The electronics shelves inside the body (L1–L3) and the fans are left out; colours follow the SolidWorks parts (`*.SLDPRT`, read once from their appearance records: black HDPE panels, `#94b3c4` printed covers, white logo); parts left at SolidWorks' default colour get their real material. Both are set in `LOOKS` in `tools/build-inhouse-assets.mjs`.
- **Loads early**: as soon as the Hardware page opens, the 3D code (three.js, React Three Fiber and drei, a separate JS chunk, `RobotViewerCanvas.tsx`) and the model files download side by side (`components/robot/modelCache.ts`). Normals aren't stored in the files (that would make them ~2.5× bigger); the viewer computes creased normals on load in a few milliseconds.
  - `public/models/so101/so101.glb` (~0.36 MB, ~120k triangles) from the SO-101's URDF + STL files ([SO-ARM100](https://github.com/TheRobotStudio/SO-ARM100), Apache-2.0): put the source in `tools/so101-source/` (git-ignored; see the top of `tools/build-so101-assets.mjs`) and run `yarn build:so101`. The arm's pose and colours are set there.
- **Posters**: `assets/technology/inhouse-poster.webp`, `r1-poster.webp`, `jackal-poster.webp` and `so101-poster.webp` are renders of the 3D models from the viewer's starting view, on a transparent background. They show while the models load, so the switch to 3D is barely visible, and stay if WebGL is missing or loading fails. After changing a model or the viewer's look: `yarn build`, `yarn render:posters` (`tools/render-posters.mjs`, needs Chrome; also renders the 360° views), then build again.
- **Without WebGL** (some browsers and computers have it turned off, e.g. Chrome on Linux with graphics acceleration off or a blocked graphics driver), the viewer shows a 360° view instead: `assets/technology/*-spin.webp`, 24 pictures all around the model in one image, rendered by `yarn render:posters` with the posters. Dragging (or ←/→) turns the robot through them (`components/robot/RobotSpin.tsx`); there's no zoom. It's only downloaded in that case.
- **three.js is pinned to 0.182.0**: newer versions print a `THREE.Clock` deprecation warning from React Three Fiber 9.8.
- **Sources**: where each model comes from is noted in comments in `data/robots.ts` and the build scripts; the pages show no credit line.
- **Licences**: the team has permission from Galaxea and Clearpath to publish the R1 and Jackal models (confirmed by the team lead, Dec 2026). Neither source is openly licensed, so ask again before using the models elsewhere.

## Images

Each page has its own folder in `src/assets/`, and every file is named after **where it appears**. To change a picture, replace the file with one of the same name. No code changes are needed.

| Folder | File | Where it appears |
|---|---|---|
| `home/` | `hero.webp` | About page, right of the title |
| | `r1-apple.webp` | About page, 2027 photo (still from the Home page film) |
| `competitions/` | `track-1-left.webp` | Track 02 (BARN), large photo on the left |
| | `track-1-right-top.webp` | Track 02, small photo top right |
| | `track-1-right-bottom.webp` | Track 02, small photo bottom right |
| | `r1-holds-apple.webp` | Track 01 (RoboCup@Home), large photo on the left (still from the Home page film) |
| | `barn-2026-stage.webp` | Blog page, Vienna story (close crop of `icra-barn-2026-team.webp`) |
| | `r1-takes-bag.webp`, `r1-meets-guest.webp` | Track 01, small photos (stills from the Home page film) |
| | `barn-2024-*.webp`, `icra-barn-2024-team.webp` | ICRA BARN 2024 page and the About page's 2024 photo. By [Than Duc Huy](https://than-duc-huy.github.io/posts/mlda-robo/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), some cropped: **keep the credit** (`barn2024Credit` in `site.ts`) |
| `team/` | `default-avatar.webp` | Not used at the moment: members without a photo show their initials (real photos are on Cloudinary) |
| | `workshop.webp` | Join Us page, right of the title |
| `about/` | `inhouse-robot.webp` | About page, 2026 picture (render of the in-house robot) |
| `news/` | `r1-sets-off.webp` | Blog, lead story (frame of the qualification video footage) |
| | `inhouse-line.webp` | Blog, in-house robot story (line render of the CAD model) |
| `sponsors/` | `sponsor-1.webp`, `sponsor-2.webp`, … | Sponsor logos in card order, same order as `sponsors` in `site.ts` (real logos, not demo) |
| | `partner-1.webp`, `partner-2.webp`, … | Collaboration logos (MLDA@EEE, Garage@EEE) in card order, same order as `corePartners` in `site.ts`; shown square, so use square images |

- For sponsors and collaborations, the logo is picked by position, so **if you reorder or add entries in `site.ts`, rename the images to match**. For example, a 3rd sponsor needs `sponsor-3.webp`.
- Prefer **WebP** for photos. The hero photo went from 1.53 MB (PNG) to 108 KB (WebP) with no visible loss.
- Photos fill their frame with `object-fit: cover`, so any aspect ratio works. The edges may be cropped.

## To do

- Article pages (or real links) for each Blog post's **Read More**.
- Replace `applyUrl` (currently an email) with the real application form link.
- A sponsorship deck PDF for the Sponsors page.
