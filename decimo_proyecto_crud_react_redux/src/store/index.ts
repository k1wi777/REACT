import {configureStore, type Middleware} from '@reduxjs/toolkit'
import usersReducer, { rollBackUser } from "./users/slice"
import { toast } from 'sonner';

const persistanceLocalStorageMiddleware :Middleware = (store) => (next) => (action) => {
    const result = next(action)
    
    localStorage.setItem("__redux__state__",JSON.stringify(store.getState()));
    

    return result
}

const syncWithDatabaseMiddleware: Middleware= store => next => action =>{
    const {type, payload} = action;
    const previousState = store.getState();
    next(action)

    if (type === 'users/deleteUserById') { 
        const userIdToRemoved = payload;
		const userToRemove = previousState.users.find((user) => user.id === payload);
		fetch(`https://jsonplaceholder.typicode.com/users/${userIdToRemoved}`, {
			method: 'DELETE'
		})
			.then(res => {
				if (res.ok) {
					toast.success(`Usuario ${userIdToRemoved} eliminado correctamente`)
				}
				throw new Error('Error al eliminar el usuario')
			})
			.catch(err => {
                toast.error(`Error deliting user ${userIdToRemoved}`)
				if(userToRemove) store.dispatch(rollBackUser(userToRemove))
				console.log(err)
				console.log('error')
			})
	}
}

export const store = configureStore({
    reducer:{
        users:usersReducer
    },
    middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(persistanceLocalStorageMiddleware,syncWithDatabaseMiddleware)
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispath = typeof store.dispatch
