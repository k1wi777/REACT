import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

import { Movies } from "./components/movies";
import { useMovies } from "./hooks/useMovies.js";
import debounce from "just-debounce-it";

function useSearch() {
  const [search, updateSearch] = useState("");
  const [error, setError] = useState(null);
  const isFirstInput = useRef(true);

  useEffect(() => {
    if (isFirstInput.current) {
      isFirstInput.current = search === "";
      return;
    }

    if (search === "") {
      setError("no se puede buscar una pelicula vacia");
      return;
    }
    if (search.match(/^\d+$/)) {
      setError("no se puede buscar una pelicula con un numero");
      return;
    }
    if (search.length < 3) {
      setError("la busqueda debe tener al menos 3 caracteres");
      return;
    }

    setError(null);
  }, [search]);

  return { search, updateSearch, error };
}

function App() {
  const [sort, setSort] = useState(false);
  const { search, updateSearch, error } = useSearch(); //el cuerpo de un custom hook se vuelve a ejecutar cada que se reenderiza
  const {
    movies: mappedMovies,
    loading,
    getMovies,
  } = useMovies({ search, sort }); //el cuerpo de un custom hook se vuelve a ejecutar cada que se reenderiza

  const debouncedGetMovies = useCallback(
    debounce(search => {
     getMovies({ search });
   }, 1000)
    ,[]
  )

  const handleSubmit = (event) => {
    event.preventDefault();
    getMovies({ search });
  };

  const handleSort = () => {
    setSort(!sort);
  };

  const handleChange = (event) => {
    const newSearch = event.target.value;
    updateSearch(newSearch);

    debouncedGetMovies(newSearch);
  };

  return (
    <div className="page">
      <header>
        <form action="" onSubmit={handleSubmit}>
          <input
            style={{
              border: "1px solid transparent",
              borderColor: error ? "red" : "transparent",
            }}
            onChange={handleChange}
            value={search}
            type="text"
            placeholder="Avengers, Star Wars, The Matrix..."
          />
          <input type="checkbox" onChange={handleSort} checked={sort} />
          <button type="submit">enviar</button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </header>

      <main>
        {loading ? (
          <h3>cargando ...</h3>
        ) : (
          <Movies movies={mappedMovies}></Movies>
        )}
      </main>
    </div>
  );
}

export default App;
