import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { getMovie } from "../api";
// import { movies } from './data/movie.js'

function Movie() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: movie,
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery({ queryKey: ["movies", id], queryFn: () => getMovie(id) });
  // const movie = movies.find((movie) => movie.id === Number(id));
  if (isPending) return <p>Loading...</p>; // no data yet
  if (isError) return <p>Movie not found</p>;

  return (
    <>
      <h1>{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </>
  );
}

export default Movie;
