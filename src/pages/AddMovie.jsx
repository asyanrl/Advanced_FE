import { useNavigate } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";
import MovieForm from "../components/MovieForm";
import "./FormPage.css";

const AddMovie = () => {
  const navigate = useNavigate();
  const { handleAdd, loading } = useMovieContext();

  const onSubmit = async (data) => {
    const result = await handleAdd(data);
    if (result.success) {
      alert("✅ Film berhasil ditambahkan!");
      navigate("/movies");
    } else {
      alert("❌ Gagal menambahkan film. Coba lagi.");
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <button className="btn-back" onClick={() => navigate(-1)}>
            ← Kembali
          </button>
          <h1>🎬 Tambah Film Baru</h1>
          <p>Lengkapi informasi film yang ingin kamu tambahkan</p>
        </div>
        <MovieForm onSubmit={onSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default AddMovie;
