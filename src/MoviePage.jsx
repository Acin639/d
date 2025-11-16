import React, { useEffect, useState } from 'react'

// Instructions:
// - Set your TMDB API key in an .env file at project root:
//   VITE_TMDB_API_KEY=your_api_key
//
// - Replace public/blackphone2.mp4 with your real local video file (same name).

const API_KEY = 'f43ec82a5f24fe6190891894b7436c7a';
const MOVIE_ID = 843527; // example: change if needed

export default function MoviePage() {
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&append_to_response=credits`);
        const data = await res.json();
        setMovie(data);
        if (data.credits && data.credits.cast) setCast(data.credits.cast.slice(0,8));
      } catch(e) {
        console.error(e);
      }
    }
    load();
  }, []);

  return (
    <div className="page-root">
      <header className="topbar">
        <div className="brand">GOOJARA.to</div>
        <div className="search"><input placeholder="Search..." /></div>
      </header>

      <main className="container">
        <nav className="breadcrumb">Movies → {movie ? movie.title : 'Movie'}</nav>

        <section className="video-hero">
          <div className="video-wrap">
            <video controls className="video-el" poster="/poster.jpg">
              <source src="/blackphone2.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="play-overlay">▶</div>
          </div>
        </section>

        <section className="info-card">
          <h1 className="title">{movie ? movie.title + (movie.release_date ? ` (${movie.release_date.slice(0,4)})` : '') : 'Loading...'}</h1>
          <div className="meta">
            <span>{movie?.runtime ?? ''}min</span>
            <span>{movie?.genres?.map(g => g.name).join(', ')}</span>
            <span>{movie?.release_date ? new Date(movie.release_date).toLocaleString(undefined,{month:'long', year:'numeric'}) : ''}</span>
            <span>IMDb: -</span>
          </div>
          <p className="overview">{movie?.overview}</p>

          <div className="director"><strong>Director:</strong> {movie?.credits?.crew?.find(c=>c.job==='Director')?.name ?? '-'}</div>
          <div className="cast"><strong>Cast:</strong> {cast.map(c=>c.name).join(', ')}</div>
        </section>

      </main>
    </div>
  )
}
