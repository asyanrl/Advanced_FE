import { useNavigate } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { handleDelete } = useMovieContext();

  const onDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm(`Hapus film "${movie.title}"?`)) {
      await handleDelete(movie.id);
    }
  };

  const onEdit = (e) => {
    e.stopPropagation();
    navigate(`/edit/${movie.id}`);
  };

  return (
    <div className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
      <div className="movie-poster">
        {movie.poster ? (
          <img src={movie.poster} alt={movie.title} />
        ) : (
          <div className="poster-placeholder">🎬</div>
        )}
        <div className="movie-rating">⭐ {movie.rating || "N/A"}</div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-genre">{movie.genre}</p>
        <p className="movie-year">{movie.year}</p>
      </div>
      <div className="movie-actions">
        <button className="btn-edit" onClick={onEdit}>
          ✏️ Edit
        </button>
        <button className="btn-delete" onClick={onDelete}>
          🗑️ Hapus
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
