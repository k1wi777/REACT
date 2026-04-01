/* eslint-disable react/react-in-jsx-scope */
import { SortBy, type User } from "../types.d";

interface Props {
  changeSorting: (sort: SortBy) => void;
  deleteUser: (id: number) => void;
  users: User[];
  showColors: boolean;
}
export function UserList({
  changeSorting,
  users,
  showColors,
  deleteUser,
}: Props) {
  return (
    <>
      <table width="100%">
        <thead>
          <tr>
            <th>foto</th>
            <th className="pointer" onClick={()=>changeSorting(SortBy.NAME)}>nombre</th>
            <th className="pointer" onClick={()=>changeSorting(SortBy.LASTNAME)}>apellido</th>
            <th className="pointer" onClick={()=>changeSorting(SortBy.CITY)}>ciudad</th>
            <th>acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => {
            const backgroundColor = index % 2 === 0 ? "#333" : "#555";
            const color = showColors ? backgroundColor : "transparent";
            return (
              <tr key={user.id} style={{ backgroundColor: color }}>
                <td>
                  <img src={user.image} alt="" />
                </td>
                <td>{user.firstName}</td>
                <td>{user.lastName}</td>
                <td>{user.address.city}</td>
                <td>
                  <button
                    onClick={() => {
                      deleteUser(user.id);
                    }}
                  >
                    delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}
