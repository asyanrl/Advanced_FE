import axiosInstance from "./axiosInstance";

const ENDPOINT = "/movies";

// GET all movies
export const getAllMovies = async () => {
  const response = await axiosInstance.get(ENDPOINT);
  return response.data;
};

// GET movie by ID
export const getMovieById = async (id) => {
  const response = await axiosInstance.get(`${ENDPOINT}/${id}`);
  return response.data;
};

// ADD (POST) new movie
export const addMovie = async (movieData) => {
  const response = await axiosInstance.post(ENDPOINT, movieData);
  return response.data;
};

// UPDATE (PUT) movie by ID
export const updateMovie = async (id, movieData) => {
  const response = await axiosInstance.put(`${ENDPOINT}/${id}`, movieData);
  return response.data;
};

// DELETE movie by ID
export const deleteMovie = async (id) => {
  const response = await axiosInstance.delete(`${ENDPOINT}/${id}`);
  return response.data;
};
