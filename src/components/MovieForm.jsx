import { useState, useEffect } from "react";
import "./MovieForm.css";

const initialState = {
  title: "",
  genre: "",
  year: "",
  rating: "",
  poster: "",
  description: "",
  director: "",
};

const MovieForm = ({ onSubmit, initialData = null, loading }) => {
  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        genre: initialData.genre || "",
        year: initialData.year || "",
        rating: initialData.rating || "",
        poster: initialData.poster || "",
        description: initialData.description || "",
        director: initialData.director || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.genre || !formData.year) {
      alert("Judul, genre, dan tahun wajib diisi!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Judul Film *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Contoh: Inception"
          required
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Genre *</label>
          <input
            type="text"
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            placeholder="Contoh: Sci-Fi, Action"
            required
          />
        </div>
        <div className="form-group">
          <label>Tahun *</label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="Contoh: 2010"
            min="1900"
            max="2099"
            required
          />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Rating (1-10)</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Contoh: 8.5"
            min="1"
            max="10"
            step="0.1"
          />
        </div>
        <div className="form-group">
          <label>Sutradara</label>
          <input
            type="text"
            name="director"
            value={formData.director}
            onChange={handleChange}
            placeholder="Contoh: Christopher Nolan"
          />
        </div>
      </div>
      <div className="form-group">
        <label>URL Poster (opsional)</label>
        <input
          type="url"
          name="poster"
          value={formData.poster}
          onChange={handleChange}
          placeholder="https://contoh.com/poster.jpg"
        />
      </div>
      <div className="form-group">
        <label>Deskripsi</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Tulis sinopsis singkat..."
          rows={4}
        />
      </div>
      <button type="submit" className="btn-submit" disabled={loading}>
        {loading ? "Menyimpan..." : initialData ? "Update Film" : "Tambah Film"}
      </button>
    </form>
  );
};

export default MovieForm;
