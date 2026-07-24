import { Link, useLocation } from "react-router-dom";
import style from "./MovieList.module.css"
export default function MovieList({ movies }) {
  const location = useLocation();

  
  return (
    <ul className={style.list}>
      {movies.map(({ original_title, id }) => {
        return (
          <li key={id} >
            <Link to={`/movies/${id}`} state={location}>{original_title}</Link>
          </li>
        );
      })}
    </ul>
  );
}
