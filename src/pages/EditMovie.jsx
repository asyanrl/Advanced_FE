import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";
import { getMovieById } from "../services/api/movieApi";
import MovieForm from "../components/MovieForm";
import "./FormPage.css";

const EditMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { handleUpdate, loading } = useMovieContext();
  const [movie, setMovie] = useState(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieById(id);
        setMovie(data);
      } catch {
        alert("Film tidak ditemukan!");
        navigate("/movies");
      } finally {
        setFetching(false);
      }
    };
    fetchMovie();
  }, [id, navigate]);

  const onSubmit = async (data) => {
    const result = await handleUpdate(id, data);
    if (result.success) {
      alert("✅ Film berhasil diupdate!");
      navigate("/movies");
    } else {
      alert("❌ Gagal mengupdate film. Coba lagi.");
    }
  };

  if (fetching) {
    return (
      <div className="form-page">
        <div className="form-container">
          <p style={{ color: "#888", textAlign: "center" }}>⏳ Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Kembali
          </button>
          <h1>✏️ Edit Film</h1>
          <p>Perbarui informasi film "{movie?.title}"</p>
        </div>
        <MovieForm onSubmit={onSubmit} initialData={movie} loading={loading} />
      </div>
    </div>
  );
};

export default EditMovie;
