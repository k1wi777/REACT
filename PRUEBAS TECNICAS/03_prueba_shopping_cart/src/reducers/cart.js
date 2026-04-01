export const cartInitialState = JSON.parse(window.localStorage.getItem('cart') )|| [];


//update localStorage with state for cart
export const updateLocalStorage = state =>{
    window.localStorage.setItem('cart',JSON.stringify(state))
}

export const cartReducer = (state, action) => {
  const { type: actionType, payload: actionPayload } = action;
  switch (actionType) {
    case "ADD_TO_CART": {
      //chekear si el producto está ya en el carrito
      const { id } = actionPayload;
      const productInCartIndex = state.findIndex((item) => item.id === id);

      if (productInCartIndex >= 0) {
        const newState = structuredClone(state); //copia profunda del arreglo de cart
        newState[productInCartIndex].quantity += 1;
        updateLocalStorage(newState);
        return newState;
      }

      //en caso de que no esté en el carrito antes
      const newState= [
        ...state,
        {
          ...actionPayload, //product
          quantity: 1,
        },
      ];
      updateLocalStorage(newState);
      return newState;
    }

    case "REMOVE_FROM_CART": {
      const { id } = actionPayload;
      const newState= state.filter((item) => item.id !== id);
      updateLocalStorage(newState);
      return newState;
    }

    case "CLEAR_CART": {
        updateLocalStorage([]);
      return [];
    }
  }
  return state;
};
