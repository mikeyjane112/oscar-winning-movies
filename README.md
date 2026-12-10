# OSCAR•GOLD — Oscar Winning Movies

A dark, cinematic, gold-and-black editorial archive of every Best Picture winner — from Wings (1927) to One Battle After Another (2025).

98 films, each with director, genre, ceremony number, a one-line story, and a **Watch on IMDb** button linking to its exact IMDb title page. 7 IMDb links corrected against Wikidata.

## Pages
- `index.html` — Home: hero, latest winner, essentials, category preview, by the numbers
- `archive.html` — The complete archive: search, decade + genre filters, sorting, watchlist (saved on-device, works across pages). Deep links: `archive.html?genre=Drama`, `?decade=1970s`, `?q=Lean`, `?view=fav`
- `categories.html` — Browse by Category: 12 genre cards, 11 era cards, 4 collections
- `category.html` — One category page: `?genre=Drama`, `?decade=2010s`, `?collection=eleven|bigfive|firsts|repeat`
- `film.html` — One film page: `?tt=tt0068646`, with previous/next winner navigation and related films
- `movies.js` — The 98-film dataset, poster URLs, and shared helpers
- `site.js` — Loader, page transitions, mobile nav, persisted watchlist, scroll reveals
- `styles.css` — The full design system, responsive from phones to desktop

## Features
- Gold loader on every page, smooth scrolling, fade-in page transitions, mobile hamburger menu
- Fluid responsive grids from 480px phones to desktop; watchlist persists in localStorage
- Film posters: theatrical posters via TMDB where available, original typographic era artwork as fallback
- Film-page detail, Surprise Me picker, decade chapters, active-filter banner with clear-all

## Run locally
Open `index.html` in a browser — static files, no build step.

## Deploy on Vercel
Import this repo in Vercel, framework preset: Other / static. No build command needed. Output is the repo root.
