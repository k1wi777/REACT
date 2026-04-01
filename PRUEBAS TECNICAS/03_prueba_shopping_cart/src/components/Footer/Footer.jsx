import "./Footer.css";

import { useFilters } from "../../hooks/useFilter";
// import { useCart } from "../../hooks/useCart";

export default function Footer() {
  const { filters } = useFilters();
//   const { cart } = useCart();
  return (
    <footer className="footer">
      {JSON.stringify(filters, null, 2)}
      <br />
      {/* {JSON.stringify(cart, null, 2)} */}
      {/*  <h4>Prueba tecnida de react de * <span>@midudev</span></h4>
        <h5>shopping cart con useContext & useReducer</h5>
         */}
    </footer>
  );
}
