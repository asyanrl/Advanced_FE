import { useState, useEffect, useCallback } from "react";
import {
  getAllMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "../services/api/movieApi";

const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all movies
  const fetchMovies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllMovies();
      setMovies(data);
    } catch (err) {
      setError("Gagal memuat data film.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  // Add movie
  const handleAdd = async (movieData) => {
    setLoading(true);
    try {
      const newMovie = await addMovie(movieData);
      setMovies((prev) => [...prev, newMovie]);
      return { success: true };
    } catch (err) {
      setError("Gagal menambah film.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  // Update movie
  const handleUpdate = async (id, movieData) => {
    setLoading(true);
    try {
      const updated = await updateMovie(id, movieData);
      setMovies((prev) => prev.map((m) => (m.id === id ? updated : m)));
      return { success: true };
    } catch (err) {
      setError("Gagal mengupdate film.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  // Delete movie
  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
      return { success: true };
    } catch (err) {
      setError("Gagal menghapus film.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  return {
    movies,
    loading,
    error,
    fetchMovies,
    handleAdd,
    handleUpdate,
    handleDelete,
  };
};

export default useMovies;
