# Astro Migration Plan (`kapilkuthe.me`)

Branch: `astro-migration`  
Goal: Migrate `kapilkuthe.me` from Eleventy (11ty) + Tailwind v3 to latest stable Astro with static output, minimal dependencies, and full parity (design, content, URLs, SEO/OG/JSON-LD, theme toggle, resume PDF).

---

## 1. Current State Review

### Stack
- **SSG / Templates**: `@11ty/eleventy` (`^3.1.2`) with Nunjucks (`.njk`) and Markdown (`.md`), `luxon` (via Eleventy/custom date filter).
- **Styling**: `tailwindcss` (`^3.4.17`), `@tailwindcss/typography` (`^0.5.16`), `postcss` (`^8.5.6`), `autoprefixer` (`^10.4.21`).
- **Client JS**: Vanilla JS in `src/assets/js/main.js` (dark/light theme toggle via `localStorage` + `.dark` class, mobile menu toggle, `IntersectionObserver` scrollspy, `/blog/` active link highlight).
- **Fonts**: Google Fonts `Inter` (400, 500, 700) in `base.njk`.
- **UI Frameworks / RSS / Analytics**: None present.

### Repository Structure
- `src/index.njk` — Home page composing `hero.njk`, `skills.njk`, `projects.njk`, `experience.njk`, `contact.njk`.
- `src/_includes/` — `base.njk`, `blog.njk`, `header.njk`, `footer.njk`, and 5 home section partials.
- `src/_data/` — `site.json`, `skills.json`, `projects.json`, `experience.json`.
- `src/blog/` — `index.njk` (paginated 6 posts/page at `/blog/` and `/blog/page/<n>/`) and `why-learn-golang.md` (`/blog/why-learn-golang/`).
- `src/sitemap.njk` -> `/sitemap.xml`, `src/robots.njk` -> `/robots.txt`.
- `src/assets/` — Passthrough copied to `/assets/` (`css/input.css`, `css/style.css`, `img/profile.png`, `img/profile.webp`, `js/main.js`, `Kapil_Kuthe_Resume.pdf`).
- Configs: `.eleventy.js`, `tailwind.config.js`, `postcss.config.js`, `package.json`.

### Build Setup
- `npm run css:build`: `postcss src/assets/css/input.css -o src/assets/css/style.css`
- `npm run build` / `build:prod`: Builds Tailwind CSS then runs `eleventy` -> `_site/`.
- `npm run dev`: `concurrently` running `css:watch` + `eleventy --serve` (port `8080`).
- Note: `.gitignore` ignores `_site/` and `dist/` (an old `dist/output.css` currently exists locally).

### Deploy Setup
- No CI/CD workflows (`.github/workflows/`), `netlify.toml`, `vercel.json`, or `CNAME` exist in the repository.
- `README.md` documents static hosting (Netlify/Vercel/GitHub Pages) with `npm run build` publishing `_site/`.
- Custom domain `https://kapilkuthe.me` is configured in `src/_data/site.json`.

### Risks & Mitigations
1. **Node.js version mismatch**: Default `node` in PATH was `v12.22.9`, whereas Astro `^7.4.14` requires `node >= 22.23.4`. Mitigation: pinned `v24.23.0` in `.nvmrc` and run `nvm use` before commands.
2. **Non-destructive scaffolding alongside Eleventy**: Existing files (`package.json`, `src/`, `tailwind.config.js`) must not be overwritten in Step 2. Mitigation: inspect/install Astro carefully or use an isolated config/entry layout until cutover, keeping Eleventy files untouched until Step 8.
3. **Tailwind v3 + Typography parity**: Design depends on Tailwind v3 utilities, `darkMode: "class"`, custom CSS variables (`--bg`, `--text`, `--accent`, `--nav-active`), and `@tailwindcss/typography` (`prose dark:prose-invert`). Mitigation: preserve Tailwind v3 + PostCSS/Astro integration rather than upgrading to Tailwind v4 unexpectedly.
4. **URL & trailing-slash parity**: Must preserve `/`, `/blog/`, `/blog/page/<n>/`, `/blog/why-learn-golang/`, `/sitemap.xml`, `/robots.txt`, and `/assets/...` (including `Kapil_Kuthe_Resume.pdf` and `profile.webp`). Mitigation: configure Astro `site: "https://kapilkuthe.me"`, `trailingSlash: "always"` (or matching directory output), and `public/assets/`.
5. **SEO / JSON-LD / Meta tags**: `base.njk` emits canonical, OG, Twitter tags, and home `Person` JSON-LD; `blog/index.njk` emits `Blog` JSON-LD; `blog.njk` emits `BlogPosting` JSON-LD. Mitigation: port all meta/JSON-LD blocks verbatim into Astro layouts/pages.
6. **Publish directory (`_site`)**: Hosting is Cloudflare Pages (static output, no `@astrojs/cloudflare` adapter, no wrangler config). Astro outputs to `dist/` during migration; in Step 8, `npm run build` will point to Astro with `outDir: "./_site"` so Cloudflare Pages settings stay unchanged.

---

## 2. Migration Decisions & Conventions

- **Node version**: Pinned in `.nvmrc` (`v24.23.0`); run `nvm use` before commands.
- **Directory structure under `src/`**: `pages/`, `layouts/`, `components/` (one per section), `data/` (JSON), `content/blog/`. Copy, don't move or edit, files Eleventy uses.
- **Styling & theme**: Keep Tailwind v3 via PostCSS (`postcss.config.js` + `tailwind.config.js` with `.astro` added to `content`); do not use `@astrojs/tailwind` or upgrade to v4. Preserve existing color/font theme tokens; no redesign.
- **Coexistence & scripts**: During Steps 2–7, Eleventy used `npm run build` (`_site/`) and Astro used `build:astro` (`dist/`). In Step 8a/8b, `npm run build` was switched to Astro (`outDir: "./_site"`) and Eleventy files/packages were removed. `.astro/` and `_site/` are in `.gitignore`.
- **Hosting**: Cloudflare Pages static output (`output: "static"`, `outDir: "./_site"` in `astro.config.mjs`; no `@astrojs/cloudflare` adapter, no wrangler config).

---

## 3. Migration Plan & Status

- [x] **Step 1**: Review stack, structure, build, deploy setup, risks; create `astro-migration` branch and `MIGRATION.md`.
- [x] **Step 2**: Scaffold Astro (`astro` `^7.4.14`), `.nvmrc`, `astro.config.mjs`, `.eleventyignore`, `src/{pages,layouts,components,data,content/blog}`, `tailwind.config.js` `.astro` glob, `dev:astro`/`build:astro` scripts; both Eleventy (`_site/`) and Astro (`dist/`) builds pass without cross-processing.
- [x] **Step 3**: Port base layout (`src/layouts/BaseLayout.astro`), `Header.astro`, `Footer.astro`, `src/styles/global.css` (from `input.css`), `src/data/site.json`, inline `<head>` theme script + header/menu/theme JS, and copied `src/assets/` -> `public/assets/`.
- [x] **Step 4**: Port home page sections (`Hero`, `Skills`, `Projects`, `Experience`, `Contact`) as Astro components backed by copied JSON data (`skills.json`, `projects.json`, `experience.json`), port scrollspy into `Header.astro`, and verify `dist/index.html` matches `_site/index.html`.
- [x] **Step 5**: Port blog with Astro Content Collections (`src/content.config.ts` glob loader), `src/utils/blog.ts`, `BlogLayout.astro`, `BlogIndex.astro`, `/blog/`, `/blog/page/<n>/`, `/blog/<slug>/`, UTC date formatting, `syntaxHighlight: false`, and `Blog`/`BlogPosting` JSON-LD (pagination verified with 7 temporary posts, then removed).
- [x] **Step 6**: Disabled `smartPunctuation` via `satteri({ features: { smartPunctuation: false } })` in `astro.config.mjs` (preserving heading IDs), added `/sitemap.xml` (`src/pages/sitemap.xml.ts`, including posts + pagination) and `/robots.txt` (`src/pages/robots.txt.ts`), synced `public/assets/css/style.css`, and verified asset checksums + post text/sitemap/robots parity.
- [x] **Step 7**: Deleted `_site/` and `dist/`, ran clean `npm ci`, `npm run build`, and `npm run build:astro`; verified full HTML/link/anchor/asset/meta/canonical/OG/JSON-LD parity (0 missing files, 0 broken links/anchors/assets, only extra `_astro/BaseLayout.*.css`; `public/assets/css/*` and `public/assets/js/*` are unused by Astro), no draft/test posts, and clean git status.
- [x] **Step 8a**: Switched `astro.config.mjs` `outDir` to `./_site`, pointed `start`/`dev`/`build`/`preview` scripts in `package.json` to Astro (kept `build:eleventy`), untracked `_site/` (`git rm -r --cached _site`, ignored via `.gitignore`), verified `npm ci` + `npm run build` outputs Astro site to `_site/`, and pushed `astro-migration`.
- [x] **Step 8b**: Removed `.eleventy.js`, `.eleventyignore`, `src/{_includes,_data,blog,assets,index.njk,robots.njk,sitemap.njk}`, `public/assets/{css,js}`; uninstalled `@11ty/eleventy`, `concurrently`, `postcss-cli`; removed `css:build`, `css:watch`, `build:eleventy` scripts; updated `tailwind.config.js`, `README.md`, and Node notes in `MIGRATION.md`; verified `npm ci` + `npm run build` and routes/links/assets.
