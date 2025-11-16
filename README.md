GOOJARA clone (React + Vite)
---------------------------
What you get:
- A lightweight React app (Vite) that clones the page layout you provided:
  header, breadcrumb, hero local <video> tag, movie info card with cast.
- A placeholder local video file: public/blackphone2.mp4 (replace with the real mp4).
- MoviePage fetches data from TMDB. You must set your TMDB API key.

Setup:
1. unzip and cd into folder
2. npm install
3. create a file .env at project root with:
   VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
4. npm run dev
5. Open http://localhost:5173

Notes:
- Replace public/blackphone2.mp4 with your real local video file (same name).
- The placeholder mp4 is small and won't play properly — replace it.
- Movie ID is set to an example ID in src/MoviePage.jsx (MOVIE_ID variable). Change if needed.
