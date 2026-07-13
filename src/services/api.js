import axios from "axios";
const API_KEY = "db49be3e69dd9bff6de58b5f8a0e3a4d";

axios.defaults.baseURL = "https://api.themoviedb.org/3/";

export async function getTrendingMovies() {
  const res = await axios.get("trending/movie/day", {
    params: {
      api_key: API_KEY,
    },
  });
  return res.data.results;
}

export async function getMovieDetails(movieId) {
  const res = await axios.get(`movie/${movieId}`, {
    params: {
      api_key: API_KEY,
    },
  });

  return res.data;
}
