import type { APIResults } from "../types";

export const fetchUsers = async ({pageParam =0}:{pageParam?:number}) => {
  return await fetch(`https://dummyjson.com/users?limit=10&skip=${pageParam}`)
    .then((res) => {
      if (!res.ok) throw new Error("error en la peticion");
      return res.json();
    })
    .then((res: APIResults) => {
      const currentPage = Number(res.skip) /10;
      const nextCursor= currentPage >= Math.ceil(res.total / 10) - 1 ? undefined : res.skip + 10;
      return {
        users: res.users,
        nextCursor,
      };
    });
};