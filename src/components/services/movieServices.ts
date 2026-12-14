import type { MovieResponse } from "@/types/movie";
import axios from "axios";

export default async function fetchMovies(query: string) {
  const response = await axios.get<MovieResponse>(
    `https://api.themoviedb.org/3/search/movie`,
    {
      params: { query },
      headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
    },
  );
  return response.data.results;
}
