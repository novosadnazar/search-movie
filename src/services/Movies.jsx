import { useState } from "react";
import { getMovieSearch } from "./api";
import MovieList from "../components/MovieList/MovieList";

function Movies() {
  const [movie, setMovie] = useState([]);
  const [query, setQuery] = useState("");

  const handleInput = (evt) => {
    setQuery(evt.target.value);
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    if (!query.trim()) {
      return;
    }
    const data = await getMovieSearch(query);
    setMovie(data);
    console.log(movie);
    setQuery("");
  };

  return (
    <>
      <h2>Movies-page</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search-movie"
          value={query}
          onChange={handleInput}
        />
        <button type="submit">Search</button>
      </form>
      {movie.length > 0 ? (
        <MovieList movies={movie} />
      ) : (
        <h3>There is no films that are you looking for by this name.</h3>
      )}
    </>
  );
}

export default Movies;
