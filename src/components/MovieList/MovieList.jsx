import { Link, useLocation } from "react-router-dom";

export default function MovieList({ movies }) {
  const location = useLocation();
  console.log(location);
  
  return (
    <ul>
      {movies.map(({ original_title, id }) => {
        return (
          <li key={id}>
            <Link to={`/movies/${id}`} state={location}>{original_title}</Link>
          </li>
        );
      })}
    </ul>
  );
}
