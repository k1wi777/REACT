import { useCallback, useMemo, useRef, useState } from "react";
import { searchMovies } from "../services/movies";

//el cuerpo de un custom hook se vuelve a ejecutar cada que se reenderiza
export function useMovies({ search, sort }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const previusSearch = useRef(search);

  const getMovies = useCallback( async ({search}) => {
    if (search === previusSearch.current) return; //evitar que se haga la misma busqueda dos veces

    try {
      setLoading(true);
      setError(null);
      previusSearch.current = search;
      const newMovies = await searchMovies({ search });
      setMovies(newMovies);
      console.log(newMovies);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }

  },[]);

  const sortedMovies = useMemo(() => {
    return sort ? [...movies].sort((a, b) => b.year - a.year) : movies;
  }, [sort, movies]);
  

  return { movies: sortedMovies, getMovies, loading };
}
