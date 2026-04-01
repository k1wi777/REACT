import { createContext, useState } from "react";

// crear el contexto / este es el que debemos consumir
export const FiltersContext = createContext();

//crear el provider para proveer el contexto a los componentes  / este nos provee acceso al contexto
export function FiltersProvider({ children }) {
  const [filters, setFilters] = useState({
    category: "all",
    minPrice: 0,
  });
  return (
    <FiltersContext.Provider
      value={{
        filters,
        setFilters,
      }}
    >
      {children}
    </FiltersContext.Provider>
  );
}
