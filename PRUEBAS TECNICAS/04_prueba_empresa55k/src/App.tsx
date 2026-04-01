/* eslint-disable react/react-in-jsx-scope */
import { SortBy, type User } from "./types.d";
import { useMemo, useState } from "react";
import "./App.css";
import { UserList } from "./components/UserList";

import { useUsers } from "./hooks/useUsers";
import { Results } from "./components/Results";



function App() {
  const { isLoading, isError, users, refetch,fetchNextPage,hasNextPage } = useUsers();

  

  const [showColors, setShowColors] = useState(false);
  const [sorting, setSorting] = useState<SortBy>(SortBy.NONE);
  const [filterCountry, setFilterCountry] = useState<string | null>(null);

  

  // const originalUsers = useRef<User[]>([]);
  // useRef => para guardar un valor que queremos que se comparta entre renderizados pero que al cambiar no vuelva a renderizar el componente

  const toggleColors = () => {
    setShowColors(!showColors);
  };

  const toggleSortByCity = () => {
    const newSortingValue = sorting === SortBy.NONE ? SortBy.CITY : SortBy.NONE;
    setSorting(newSortingValue);
  };

  const handleDelete = (id: number) => {
    /*  const filteredUsers = users.filter((user) => {
      return user.id !== id;
    }); */
    // setUsers(filteredUsers);
  };
  const handleReset = () => {
    // setUsers(originalUsers.current);
    refetch();
  };

  const handleChangeSort = (sort: SortBy) => {
    setSorting(sort);
  };

  /* useEffect(() => {
    setLoading(true);
    setError(false);
    //peticiones asincronas a una url
    fetchUsers(currentPage)
      .then((users) => {
        setUsers((prevsUsers) => {
          const newUsers = prevsUsers.concat(users);
          originalUsers.current = newUsers;
          return newUsers;
        });
      })
      .catch((err) => {
        setError(err);
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentPage]); */

  const filteredUsers = useMemo(() => {
    console.log("calculate filteredUsers");
    return filterCountry && filterCountry.length > 0
      ? users.filter((user) => {
          return user.address.city
            .toLowerCase()
            .includes(filterCountry.toLowerCase());
        })
      : users;
  }, [users, filterCountry]);

  const sortedUsers = useMemo(() => {
    console.log("calculate sortedesUsers");
    if (sorting === SortBy.NONE) return filteredUsers;

    const compareProperties: Record<string, (user: User) => any> = {
      [SortBy.NAME]: (user) => user.firstName,
      [SortBy.LASTNAME]: (user) => user.lastName,
      [SortBy.CITY]: (user) => user.address.city,
    };
    // toSorted es un nuevo metodo de los array para indicale que debe hacer actomaticamnete una copia ya que hvamos a sortear el array

    return filteredUsers.toSorted((a, b) => {
      const extractProperty = compareProperties[sorting];
      return extractProperty(a).localeCompare(extractProperty(b));
    });
  }, [filteredUsers, sorting]);

  return (
    <>
      <h1>prueba tecnica</h1>
      <Results/>
      <header>
        <button onClick={toggleColors}>Colorear filas</button>
        <button onClick={toggleSortByCity}>
          {sorting === SortBy.CITY ? "default" : "ordenar por ciudad"}
        </button>
        <button onClick={handleReset}>Resetear estado</button>

        <input
          type="text"
          placeholder="filtra por ciudad"
          onChange={(e) => {
            setFilterCountry(e.target.value);
          }}
        />
      </header>
      <main>
        {users.length > 0 && (
          <UserList
            changeSorting={handleChangeSort}
            deleteUser={handleDelete}
            showColors={showColors}
            users={sortedUsers}
          ></UserList>
        )}
        {isLoading && <strong>cargando...</strong>}
        {isError && <p>Ha ocurrido un ERROR</p>}
        {!isLoading && !isError && users.length === 0 && (
          <p>no hay usuarios </p>
        )}

        {!isLoading && !isError && hasNextPage&& (
          <button onClick={async () => await fetchNextPage()}>
            cargar más resultados
          </button>
        )}
        {!isLoading && !isError && !hasNextPage && <p>no hay mas resultados</p>}
      </main>
    </>
  );
}

export default App;
