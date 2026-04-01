import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../services/users";

//tecnicamente infiniteQuery crea en el cache su propio estado global para cada queryKey que le pasemos, pero nosotros lo vamos a envolver en un custom hook para tener una interfaz mas limpia y poder añadirle funcionalidades extra si queremos sin tener que tocar el componente que lo consume
export const useUsers = () => {
  const { isLoading, isError, data, refetch, fetchNextPage, hasNextPage } =
    useInfiniteQuery({
      queryKey: ["users"],
      queryFn: fetchUsers,
      getNextPageParam: (lastPage) => {
        return lastPage.nextCursor;
      },
      initialPageParam: 0,
      refetchOnWindowFocus: false, // para que no haga una nueva peticion cada vez que volvemos a la pestaña(esto lo hace react query para garantizar que siempre estemos viendo informacion actualizada), si queremos que lo haga cada cierto tiempo podemos usar refetchInterval
    });

  return {
    refetch,
    fetchNextPage,
    isLoading,
    isError,
    users: data?.pages?.flatMap((page) => page.users) ?? [],
    hasNextPage,
  };
};
