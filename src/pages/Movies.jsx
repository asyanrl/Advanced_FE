import { useState } from "react";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";
import "./Movies.css";

const Movies = () => {
  const { movies, loading, error, fetchMovies } = useMovieContext();
  const [search, setSearch] = useState("");

  const filtered = movies.filter(
    (m) =>
      m.title?.toLowerCase().includes(search.toLowerCase()) ||
      m.genre?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading && movies.length === 0) {
    return (
      <div className="page-center">
        <div className="loader">⏳ Memuat film...</div>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <div className="movies-header">
        <div>
          <h1>🎬 Koleksi Film</h1>
          <p>{movies.length} film tersedia</p>
        </div>
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Cari judul atau genre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {error && (
        <div className="error-box">
          ⚠️ {error}{" "}
          <button onClick={fetchMovies} className="retry-btn">
            Coba Lagi
          </button>
        </div>
      )}

      {filtered.length === 0 && !loading ? (
        <div className="empty-state">
          <p>🎭 Tidak ada film yang ditemukan.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Movies;
