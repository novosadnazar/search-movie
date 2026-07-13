import { useEffect, useState } from "react";
import { getTrendingMovies } from "../../services/api";
import MovieList from "../../components/MovieList/MovieList";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const data = await getTrendingMovies();
      setMovies(data);
    }
    fetchMovies();
  }, []);
  //   console.log(movies);

  return (
    <>
      <h2>Trending Todays Films</h2>
      <MovieList movies={movies} />
    </>
  );
}

export default Home;
