/* eslint-disable react/react-in-jsx-scope */
import { useUsers } from "../hooks/useUsers"

export function Results() {
    const {users}= useUsers();// de los datos que ya tiene cachado react query, no hace una nueva peticion, simplemente me devuelve los datos que ya tiene guardados en cache, asi que seria un estado global pero gestionado por react query, no por mi, lo que me permite no tener que preocuparme por actualizarlo cada vez que hago una peticion, react query se encarga de eso por mi
    
    return (
        <h3>resultados {users.length}</h3>
    )
}