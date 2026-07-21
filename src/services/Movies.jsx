import { set } from "date-fns";
import { useState } from "react";

function Movies() {
  const [movie, setMovie] = useState([]);
  const [query, setQuery]=useState("")

  const handleInput = (evt) => {
    setQuery(evt.target.value)
   
  }

  const handleSubmit = (evt) => {
    evt.preventDefault()
if ( !query.trim()) {
  return
}
    console.log(query);
    setQuery("")
  }

  return (
    <>
      <h2>Movies-page</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Search-movie" value={query} onChange={handleInput}/>
        <button type="submit">Search</button>
      </form>
    </>
    )
}

export default Movies;
