# AJFlix

A Netflix-inspired movie & TV streaming front end built as a portfolio project. Original branding, TMDB-powered catalog data, and a fully custom dark cinematic UI.

**Not affiliated with Netflix.** No copyrighted logos, assets, or video content are used — posters/backdrops are placeholder images and demo video playback uses a public-domain sample clip.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router v6
- Framer Motion
- Lucide React icons
- Axios + TMDB API (with an offline demo-data fallback)

## Getting Started

```bash
npm install
cp .env.example .env
# add your TMDB API key to .env (get one free at themoviedb.org)
npm run dev
```

If you skip the TMDB key, AJFlix automatically runs on a built-in demo catalog (`src/services/mockData.js`) so the whole app — home rows, search, details, filters — is explorable with zero setup.

```bash
npm run build      # production build to /dist
npm run preview    # preview the production build locally
```

## Project Structure

```
src/
├── components/    # Navbar, HeroBanner, MovieCard, MovieRow, VideoPlayer, etc.
├── pages/         # Route-level views (Home, Movies, Search, Watch, Login, ...)
├── services/      # tmdb.js (API client) + mockData.js (offline catalog)
├── context/       # Auth, My List / Continue Watching, Toast notifications
├── hooks/         # useDebounce, useFetch
├── utils/         # formatting helpers
└── App.jsx        # route table
```

## Routes

`/` `/movies` `/tv-shows` `/popular` `/search` `/movie/:id` `/tv/:id`
`/watch/:id` `/my-list` `/profiles` `/login` `/signup` `/settings`

## Notes on Auth & Storage

Authentication is mocked client-side (any email + 4+ character password works) so the project runs without a backend. My List, Continue Watching, and watch history persist to `localStorage`. Swap `AuthContext.jsx` for Firebase Auth or your own API when you're ready to go to production — the interface (`login`, `signup`, `logout`) is designed to drop in a real backend without touching the UI.

## Deploying

Static build output (`npm run build` → `/dist`) can be deployed to S3 + CloudFront, Vercel, Netlify, or any static host — a good fit for an AWS + DevOps portfolio piece.
