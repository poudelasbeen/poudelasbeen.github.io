# Asbin Poudel — React Portfolio & Blog

React 18 + Vite. Dark mode, responsive layout, and a blog with search and category filters.
Uses hash routing (`#/blog`, `#/post/slug`), so it works on any static host with no server setup.

## Run in VS Code
Requires Node.js 18 or newer (https://nodejs.org).
```bash
npm install
npm run dev        # opens at http://localhost:5173
```

## Project structure
```
src/
  data/profile.js      <- your details, experience, skills, education, certifications, projects
  data/posts.js        <- your blog articles
  components/          <- Header, Hero, About, Experience, Skills, EducationCerts,
                          Projects, LatestPosts, PostCard, Contact, Footer
  pages/               <- Home, Blog, Post
  hooks/               <- useHashRoute, useTheme
  index.css            <- all styling (colors are variables at the top)
```

## Add a blog article
Open `src/data/posts.js`, copy one block to the top of the `posts` list and change
`slug` (unique, lowercase-with-dashes), `title`, `date` (YYYY-MM-DD), `category`,
`excerpt`, `readTime` and `content` (HTML). Save; the dev server reloads by itself.

## Add this into an existing React project instead
1. Copy `src/components`, `src/pages`, `src/hooks`, `src/data`, `src/utils.js` and `src/index.css` into your project's `src`.
2. Copy `src/App.jsx` and import `./index.css` in your `main.jsx`.
3. Add the Google Fonts `<link>` from `index.html` to your own `index.html`.
(Works with Vite or Create React App; no extra packages are needed besides React.)

## Build for hosting
```bash
npm run build      # creates the dist/ folder
npm run preview    # test the production build locally
```

## Host it
**GitHub Pages (free, automatic)**
1. Push this project to a public GitHub repo (branch `main`).
2. Repo Settings -> Pages -> Source: **GitHub Actions**.
3. Every push runs `.github/workflows/deploy.yml` and publishes the site at
   `https://YOUR-USERNAME.github.io/YOUR-REPO/`.

**Netlify**: New site from Git, build command `npm run build`, publish directory `dist`.
**Vercel**: Import the repo; framework preset "Vite". Defaults work.
**Any VM / server**: run `npm run build`, then copy the contents of `dist/` to your web root
(for nginx: `/var/www/html`). No rewrite rules are needed.

## Customize
- Text, links, skills, projects: `src/data/profile.js` (check the GitHub/LinkedIn links and point each project at its own repo).
- Accent color: `--accent` at the top of `src/index.css`.
