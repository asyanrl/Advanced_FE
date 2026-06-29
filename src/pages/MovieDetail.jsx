import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getMovieById } from "../services/api/movieApi";
import { useMovieContext } from "../context/MovieContext";
import "./MovieDetail.css";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleDelete } = useMovieContext();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await getMovieById(id);
        setMovie(data);
      } catch {
        alert("Film tidak ditemukan!");
        navigate("/movies");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const onDelete = async () => {
    if (window.confirm(`Hapus film "${movie.title}"?`)) {
      const result = await handleDelete(id);
      if (result.success) {
        alert("✅ Film berhasil dihapus!");
        navigate("/movies");
      }
    }
  };

  if (loading) {
    return (
      <div className="detail-page">
        <p className="loading-text">⏳ Memuat detail film...</p>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Kembali
        </button>
        <div className="detail-content">
          <div className="detail-poster">
            {movie.poster ? (
              <img src={movie.poster} alt={movie.title} />
            ) : (
              <div className="poster-placeholder-lg">🎬</div>
            )}
          </div>
          <div className="detail-info">
            <p className="detail-genre">{movie.genre}</p>
            <h1 className="detail-title">{movie.title}</h1>
            <div className="detail-meta">
              <span>📅 {movie.year}</span>
              {movie.rating && <span>⭐ {movie.rating}/10</span>}
              {movie.director && <span>🎥 {movie.director}</span>}
            </div>
            {movie.description && (
              <p className="detail-description">{movie.description}</p>
            )}
            <div className="detail-actions">
              <button
                className="btn-edit-detail"
                onClick={() => navigate(`/edit/${movie.id}`)}
              >
                ✏️ Edit Film
              </button>
              <button className="btn-delete-detail" onClick={onDelete}>
                🗑️ Hapus Film
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
