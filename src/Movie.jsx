
import { useParams, useNavigate } from 'react-router-dom'
import { movies } from './data/movie.js'
function Movie() {
    const { id } = useParams();
    const navigate = useNavigate();
    const movie = movies.find((movie) => movie.id === Number(id));
    if (!movie) {
        return <p>Movie not found</p>;
    }
    return (
<>
<h1>{movie.title}</h1>
<p>Year: {movie.year}</p>
<p>Genre: {movie.genre}</p>
<button onClick={() => navigate(-1)}>Back</button>
</>
    )
}

export default Movie