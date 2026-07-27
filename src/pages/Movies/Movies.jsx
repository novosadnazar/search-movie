import { useState } from "react";
import { getMovieSearch } from "../../services/api";
import style from "./Movies.module.css";
import MovieList from "../../components/MovieList/MovieList";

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
   
    setQuery("");
  };

  return (
    <>
      <h2 className={style.title}>Movies-page</h2>
      <form onSubmit={handleSubmit} className={style.form}>
        <input
          type="text"
          placeholder="Search-movie"
          value={query}
          onChange={handleInput}
          className={style.inpt}
        />
        <button type="submit" className={style.btn}>Search</button>
      </form>
      {movie.length > 0 ? (
        <MovieList movies={movie} />
      ) : (
        <h3 className={style.text} >There is no films that are you looking for by this name.</h3>
      )}
    </>
  );
}
//
export default Movies;
