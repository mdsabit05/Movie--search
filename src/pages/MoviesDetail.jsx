import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=3d234f7d&i=${id}`
      );
      const data = await res.json();
      setMovie(data);
    };
    getMovie();
  }, [id]);

  if (!movie) {
    return <h2 className="loading">Loading movie...</h2>;
  }

  return (
    <div className="movie-detail">
      <Link to="/" className="back-btn">← Back</Link>

      <div className="movie-container">
        <img src={movie.Poster} alt={movie.Title} className="movie-poster" />

        <div className="movie-info">
          <h1>{movie.Title}</h1>
          <p><b>Year:</b> {movie.Year}</p>
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Runtime:</b> {movie.Runtime}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>Director:</b> {movie.Director}</p>
          <p><b>IMDb Rating:</b> ⭐ {movie.imdbRating}</p>
          <p className="plot">{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;