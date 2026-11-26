# Talkamo

An Arabic (RTL) blog and publishing platform with a public reading site and a password-protected author dashboard. Built with **React + TypeScript** on the front end and a small **PHP + MySQL** JSON API on the back end.

## Features

**Public site**
- Landing page with most-viewed and recent posts
- Blog listing, category browsing, and single-post pages with related posts
- Per-post view counter
- Email newsletter subscription

**Author dashboard** (`/dashboard`)
- Session-based login (bcrypt password check, 1-hour inactivity timeout, session ID regeneration)
- Stats: total views, posts, drafts, published
- Create, edit and delete posts, with draft/published status, featured flag, category and reading time
- Rich-text editor (Tiptap) with code blocks, math (KaTeX), diagrams, drawing (Excalidraw) and image cropping

## Tech stack

| Layer    | Tools |
|----------|-------|
| Frontend | React 19, TypeScript, Vite 7, React Router 7, TanStack Query, Tailwind CSS, Radix UI, Sonner, Lucide |
| Editor   | `reactjs-tiptap-editor`, Excalidraw, KaTeX |
| Backend  | PHP 8, MySQL (`mysqli`, prepared statements), PHP sessions |

## Project structure

```
backend/
  posts.php          # main API: auth, posts, categories, stats (action=… query param)
  subscribe.php      # newsletter subscription
  conn.example.php   # DB config template (copy to conn.php)
  cors.php           # CORS origin allowlist
  schema.sql         # database schema + category seed
src/
  pages/             # route components (Index, BlogPosts, BlogPostPage, Dashboard, Login…)
  components/        # Hero, Features, Editor, Header, Footer… and ui/ primitives
  hooks/  lib/
```

## Getting started

### Prerequisites
Node 18+, PHP 8+, MySQL/MariaDB.

### 1. Backend
```bash
cp backend/conn.example.php backend/conn.php   # then edit credentials
```
Import the schema (creates the `talkamo` database, tables and categories):
```bash
mysql -u <user> -p < backend/schema.sql
```
Then create your first author. The commented example at the bottom of `schema.sql` shows how to generate the password hash.

### 2. Frontend
```bash
npm install
npm run dev
```
The app calls the API at `/backend/*.php`; `vite.config.ts` proxies that path to `localhost:8000`. Run the PHP side from the project root:
```bash
php -S localhost:8000
```
Then open http://localhost:5173. To allow other origins, edit the allowlist in `backend/cors.php`.

### 3. Production build
```bash
npm run build   # outputs dist/
```
Deploy `dist/` and `backend/` to the same origin on a PHP host (with SPA fallback to `index.html`).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Known limitations / roadmap
- No automated tests
- Password reset page is UI only (no backend yet)
