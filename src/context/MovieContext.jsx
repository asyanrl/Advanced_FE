import { createContext, useContext } from "react";
import useMovies from "../hooks/useMovies";

const MovieContext = createContext(null);

export const MovieProvider = ({ children }) => {
  const movieState = useMovies();

  return (
    <MovieContext.Provider value={movieState}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovieContext must be used within a MovieProvider");
  }
  return context;
};
