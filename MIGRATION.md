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
1. **Node.js version mismatch**: Default `node` in PATH is `v12.22.9`, which cannot run modern Astro. `nvm` has `v20.15.1` and `v22.5.1` installed. Mitigation: use Node 20/22 for all Astro CLI/build commands and ensure deployment Node version is compatible (`.nvmrc` / `engines` if approved later).
2. **Non-destructive scaffolding alongside Eleventy**: Existing files (`package.json`, `src/`, `tailwind.config.js`) must not be overwritten in Step 2. Mitigation: inspect/install Astro carefully or use an isolated config/entry layout until cutover, keeping Eleventy files untouched until Step 8.
3. **Tailwind v3 + Typography parity**: Design depends on Tailwind v3 utilities, `darkMode: "class"`, custom CSS variables (`--bg`, `--text`, `--accent`, `--nav-active`), and `@tailwindcss/typography` (`prose dark:prose-invert`). Mitigation: preserve Tailwind v3 + PostCSS/Astro integration rather than upgrading to Tailwind v4 unexpectedly.
4. **URL & trailing-slash parity**: Must preserve `/`, `/blog/`, `/blog/page/<n>/`, `/blog/why-learn-golang/`, `/sitemap.xml`, `/robots.txt`, and `/assets/...` (including `Kapil_Kuthe_Resume.pdf` and `profile.webp`). Mitigation: configure Astro `site: "https://kapilkuthe.me"`, `trailingSlash: "always"` (or matching directory output), and `public/assets/`.
5. **SEO / JSON-LD / Meta tags**: `base.njk` emits canonical, OG, Twitter tags, and home `Person` JSON-LD; `blog/index.njk` emits `Blog` JSON-LD; `blog.njk` emits `BlogPosting` JSON-LD. Mitigation: port all meta/JSON-LD blocks verbatim into Astro layouts/pages.
6. **Publish directory change (`_site` -> `dist`)**: External hosting (e.g., Netlify) configured for `_site` will need updating or Astro `outDir` coordination in Step 8.

---

## 2. Migration Plan & Status

- [x] **Step 1**: Review stack, structure, build, deploy setup, risks; create `astro-migration` branch and `MIGRATION.md`.
- [ ] **Step 2**: Scaffold Astro (latest stable, static output, minimal deps) without overwriting existing Eleventy files.
- [ ] **Step 3**: Port base layout, header, footer, global/Tailwind styles, and theme toggle + nav JS.
- [ ] **Step 4**: Port home page sections (`Hero`, `Skills`, `Projects`, `Experience`, `Contact`) as Astro components backed by existing JSON data.
- [ ] **Step 5**: Port blog using Astro Content Collections, preserving `/blog/`, pagination, tags, JSON-LD, and `/blog/why-learn-golang/` URL.
- [ ] **Step 6**: Port static assets (`/assets/...`, resume PDF, images), SEO/OG meta tags, `sitemap.xml`, `robots.txt` (no RSS exists currently).
- [ ] **Step 7**: Run production build, verify all routes, assets, links, SEO tags, and compare output with `_site/`.
- [ ] **Step 8**: Update deploy config and remove old Eleventy files (only after user approval).
