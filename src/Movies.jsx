import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getMovies, createMovie } from '../api'
import { useRef } from 'react'

function Movies() {
  const queryClient = useQueryClient()
  const refName = useRef()
  const refYear = useRef()
  const refGenre = useRef()

  const {
    data: movies,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  })

  const addMovie = useMutation({
    mutationFn: createMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movies'] })
      refName.current.value = ''
      refYear.current.value = ''
      refGenre.current.value = ''
    },
  })

  function saveMovie(e) {
    e.preventDefault()

    const newMovie = {
      title: refName.current.value,
      year: refYear.current.value,
      genre: refGenre.current.value,
    }

    addMovie.mutate(newMovie)
  }

  if (isPending) return <p>loading..</p>
  if (isError) return <p>{error.message}</p>

  return (
    <div>
      <h1>Movies</h1>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
      <form onSubmit={saveMovie}>
        <label htmlFor="name">name</label>
        <input type="text" id="name" ref={refName} />
        <label htmlFor="year">year</label>
        <input type="text" id="year" ref={refYear} />
        <label htmlFor="genre">genre</label>
        <input type="text" id="genre" ref={refGenre} />
        <button type="submit" disabled={addMovie.isPending}>
          {addMovie.isPending ? 'Saving...' : 'Add Movie'}
        </button>
      </form>
    </div>
  )
}

export default Movies
