import { useId } from "react";
import { CartIcon, ClearCartIcon, RemoveFromCartIcon } from "../Icons";
import "./Cart.css";
import { useCart } from "../../hooks/useCart";

function CartItem({thumbnail,price,title,quantity, addToCart}) {
  return (
    <li>
      <img
        src={thumbnail}
        alt={title}
      />

      <div>
        <strong>{title}</strong> - ${price}
      </div>

      <footer>
        <small>Qty: {quantity}</small>
        <button onClick={addToCart}>+</button>
      </footer>
    </li>
  );
}

export default function Cart() {
  const cartCheckboxID = useId();
  const { cart, clearCart , addToCart} = useCart();

  return (
    <>
      <label className="cart-button" htmlFor={cartCheckboxID}>
        <CartIcon />
      </label>
      <input type="checkbox" id={cartCheckboxID} hidden />

      <aside className="cart">
        <ul>
            {cart.map(product =>(
                <CartItem key={product.id} addToCart={() => addToCart(product)} {...product}/>
            ))}
        </ul>
        <button onClick={clearCart}>
          <ClearCartIcon />
        </button>
      </aside>
    </>
  );
}
