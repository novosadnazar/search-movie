import { useParams } from "react-router-dom";
import { getMovieDetails } from "../../services/api";
import { useEffect, useState } from "react";

function MovieDetail() {
  const [movieDetails, setMovieDetails] = useState({});

  const { movieId } = useParams("");
  // console.log(movieId);

  useEffect(() => {
    async function fetchMovie() {
      const data = await getMovieDetails(movieId);
      setMovieDetails(data);
    }
    fetchMovie();
  }, [movieId]);
  console.log(movieDetails.genres);

  const imageUrl = `https://image.tmdb.org/t/p/w500/${movieDetails.poster_path}`;

  return (
    <div>
      {movieDetails.poster_path ? <img src={imageUrl} alt={movieDetails.original_title} /> : <p>Image is not found</p>}

      <div>
        <h2>
          {movieDetails.original_title} ({movieDetails.release_date})
        </h2>
        <p>User score: {movieDetails.vote_average}</p>
        <p>Overview</p>
        <p>{movieDetails.overview}</p>
        <p>Genres</p>
        {movieDetails.genres && (
          <ul>
            {movieDetails.genres.map(({ name, id }) => (
              <li key={id}>{name}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MovieDetail;

//    https://image.tmdb.org/t/p/w500/1E5baAaEse26fej7uHcjOgEE2t2.jpg
