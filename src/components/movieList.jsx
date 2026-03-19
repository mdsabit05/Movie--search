import React from "react";
import MovieCard from "./movieCard";

function MovieList({ movies }) {
  return (
    <div className="movies">
      {movies.map((movie, index) => (
        <MovieCard key={index} movie={movie} />
      ))}
    </div>
  );
}
export default MovieList;