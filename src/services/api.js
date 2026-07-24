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

export async function getMovieCast(movieId) {
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/${movieId}/credits`,
    {
      params: {
        api_key: API_KEY,
      },
    },
  );
  return res.data.cast;
}

export async function getMovieReviews(movieId) {
  const res = await axios.get(
    `https://api.themoviedb.org/3/movie/${movieId}/reviews`,
    {
      params: {
        api_key: API_KEY,
      },
    },
  );
  return res.data.results;
}

export async function getMovieSearch(query) {
  const res = await axios.get(`https://api.themoviedb.org/3/search/movie`, {
    params: {
      api_key: API_KEY,
      query: query
    },
  });
  return res.data.results
}
