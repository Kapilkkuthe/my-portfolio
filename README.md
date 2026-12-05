# 🚀 Kapil Kuthe – Senior Backend Developer Portfolio & Blog

A personal **portfolio website + technical blog** built with [**Astro**](https://astro.build/) and **TailwindCSS** (v3). It showcases **backend projects, fintech/banking experience, and blogs** on Go, Java, and modern distributed systems.

Designed with a clean, production-grade architecture focusing on **recruiter conversion, Core Web Vitals performance, SEO optimization, and WCAG 2.2 AA accessibility standards**.

---

## 📂 Project Structure

```
my-portfolio/
├── public/
│   └── assets/
│       ├── img/
│       │   ├── profile.png
│       │   └── profile.webp      # Optimized eagerly loaded avatar image
│       └── Kapil_Kuthe_Resume.pdf
├── src/
│   ├── components/               # Astro UI & section components
│   │   ├── BlogIndex.astro       # Paginated blog listing + Blog JSON-LD
│   │   ├── Contact.astro         # Call-to-action contact section
│   │   ├── Experience.astro      # Chronological timeline list
│   │   ├── Footer.astro          # Dynamic copyright footer
│   │   ├── Header.astro          # Navigation, scrollspy, mobile menu, theme toggle
│   │   ├── Hero.astro            # Welcome banner, typing script, avatar
│   │   ├── Projects.astro        # Projects list with tech tags and GitHub links
│   │   └── Skills.astro          # Semantic skill progress bars & tags
│   ├── content/
│   │   └── blog/                 # Markdown blog posts (Content Collections)
│   │       └── why-learn-golang.md
│   ├── data/                     # Content JSON data files
│   │   ├── experience.json       # Chronological timeline details
│   │   ├── projects.json         # Projects list, tech stacks, and GitHub links
│   │   ├── site.json             # Global site metadata (author, social links, base URL)
│   │   └── skills.json           # Skill levels, categories, and devicon SVGs
│   ├── layouts/
│   │   ├── BaseLayout.astro      # Core HTML layout shell (head, theme init, Person JSON-LD)
│   │   └── BlogLayout.astro      # Blog post layout + BlogPosting JSON-LD
│   ├── pages/
│   │   ├── blog/
│   │   │   ├── index.astro       # Blog page 1 (/blog/)
│   │   │   ├── page/[page].astro # Paginated blog pages (/blog/page/<n>/)
│   │   │   └── [slug].astro      # Blog post routes (/blog/<slug>/)
│   │   ├── index.astro           # Home page
│   │   ├── robots.txt.ts         # Dynamic robots.txt endpoint
│   │   └── sitemap.xml.ts        # Dynamic sitemap.xml endpoint
│   ├── styles/
│   │   └── global.css            # Tailwind directives, CSS theme variables, utilities
│   ├── utils/
│   │   └── blog.ts               # Post sorting, UTC date formatting, summary helpers
│   └── content.config.ts         # Astro Content Collections schema & glob loader
├── .nvmrc                        # Pinned Node.js version (v24.23.0)
├── astro.config.mjs              # Astro configuration (static output to _site/)
├── postcss.config.js             # PostCSS configuration (Tailwind v3 + Autoprefixer)
├── tailwind.config.js            # Tailwind CSS design system rules
└── package.json                  # Dependencies and build scripts
```

---

## ⚙️ Setup & Installation

> [!NOTE]
> This project requires **Node.js `>=22.23.4`** (pinned to `v24.23.0` in `.nvmrc`) to run Astro.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kapilkkuthe/my-portfolio.git
   cd my-portfolio
   ```

2. **Activate the pinned Node version and install dependencies:**
   ```bash
   nvm use
   npm ci
   ```

3. **Run local development server:**
   ```bash
   npm run dev
   ```
   Open → [http://localhost:4321](http://localhost:4321)

4. **Build production static assets:**
   ```bash
   npm run build
   ```
   Built HTML/assets compile into the `_site/` directory.

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## 🛠️ Tech Stack & Dependencies

* **Astro** – Static site generator (`output: "static"`)
* **TailwindCSS (v3)** – Utility CSS framework via PostCSS
* **@tailwindcss/typography** – Prose styling for blog posts

---

## ✨ Production-Grade Features

* **Data-Driven Architecture:** Project details, skills, and experience items live in JSON files under `src/data/`, decoupled from Astro component markup.
* **WCAG 2.2 AA Compliance:**
  * Viewport scaling allows user zooming.
  * High-contrast amber accents on light and dark backgrounds.
  * Keyboard-focusable skip-to-content link.
  * Semantic elements (`<ol>`, `<li>`, progressbar roles) for screen reader accessibility.
* **Performance Tuning (Core Web Vitals):**
  * WebP avatar configured with `loading="eager"`, `fetchpriority="high"`, and `decoding="async"`.
  * Zero heavy client-side frameworks; inline pre-paint theme script prevents dark-mode flash.
* **SEO Excellence:**
  * Meta descriptions, OG/Twitter tags, canonical URLs, and `Person`, `Blog`, and `BlogPosting` JSON-LD schemas.
  * Generated `/sitemap.xml` and `/robots.txt` endpoints.
* **Recruiter Call-to-Actions:** Accessible resume download link and high-contrast email contact section.

---

## 📝 Modifying Content & Writing Posts

### Editing Portfolio Sections
Modify text lists directly in `src/data/`:
* **Add a Skill:** Modify `src/data/skills.json`
* **Add a Project:** Modify `src/data/projects.json`
* **Add Experience:** Modify `src/data/experience.json`

### Creating a Blog Post
1. Create a new markdown file under `src/content/blog/`:
   `src/content/blog/my-new-article.md`
2. Add metadata front matter:
   ```yaml
   ---
   title: "My New Article Title"
   date: 2026-08-02
   tags: post
   description: "Enter SEO summary description"
   author: "Kapil Kuthe"
   ---
   ```
3. Write the article in standard Markdown below the front matter divider.

---

## 📬 Deployment

`npm run build` outputs static files to `_site/`, configured for **Cloudflare Pages** (static output, no adapter required):
* Build command: `npm run build`
* Build output directory: `_site`
* Node version: `.nvmrc` (`v24.23.0`)

---

## 👤 Author

**Kapil Kuthe**  
*Senior Backend Developer (Go, Java Spring Boot, Fintech APIs)*  
* [GitHub](https://github.com/kapilkkuthe)
* [LinkedIn](https://linkedin.com/in/kapil-kuthe)

---

## 📄 License

MIT License. Feel free to clone, edit, and use with attribution.
