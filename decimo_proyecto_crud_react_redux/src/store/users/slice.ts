import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { act } from "react";

const DEFAULT_STATE = [
    {
    id: "1",
    name: "Yazman Rodriguez",
    email: "yazmanito@gmail.com",
    github: "k1wi777",
  },
  {
    id: "2",
    name: "John Doe",
    email: "leo@gmail.com",
    github: "leo",
  },
  {
    id: "3",
    name: "Haakon Dahlberg",
    email: "haakon@gmail.com",
    github: "midudev",
  },
  {
    id:"4",
    name: " Jesus Carrascal",
    email: "jesuscarascal@gmail.com",
    github: "TheJisus28"
  }
]

 export type UserId = string

export interface User {
  name: string;
  email: string;
  github: string;
}

export interface UserWithId extends User {
  id: UserId;
}

const initialState: UserWithId[] = (()=>{
    const persistedState = localStorage.getItem("__redux__state__");
    return persistedState ? JSON.parse(persistedState).users: DEFAULT_STATE;
})();




export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addNewUser: (state, action: PayloadAction<UserId>)=>{
        const id = crypto.randomUUID()
        state.push({id,...action.payload})// con redux podemos mutar el estado directamente porque internamente se encarga de crear una copia inmutable del estado y aplicar los cambios sobre esa copia, lo que nos permite escribir código más sencillo y directo sin preocuparnos por la inmutabilidad del estado.
        
    },
    deleteUserById:(state,action: PayloadAction<UserId>)=>{
        const id= action.payload;
        return state.filter((user)=>user.id!== id);
    },
    rollBackUser: (state,action: PayloadAction<UserWithId>)=>{
        const isUserAlreadyDefined = state.some(user=> user.id === action.payload.id)
        if(!isUserAlreadyDefined) return [...state, action.payload ];
    }
  },
  
});

export default usersSlice.reducer;

export const {addNewUser,deleteUserById,rollBackUser} = usersSlice.actions;