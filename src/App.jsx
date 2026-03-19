import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/searchBar";
import MovieList from "./components/movieList";
import MoviesDetail from "./pages/MoviesDetail";
import { Routes ,Route } from "react-router-dom";

const App = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=3d234f7d&s=${query}`
    );
    const data = await res.json();
    setMovies(data.Search || []);
    setLoading(false);
  };

  return (
    <div className="app">
      <h1>Movie Search</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar query={query} setQuery={setQuery} search={search} />
              <MovieList movies={movies} />
            </>
          }
        />

        <Route path="/movie/:id" element={<MoviesDetail />} />
      </Routes>
    </div>
  );
};

export default App;
