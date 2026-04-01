import Products from "./components/Products/Products";
import "./App.css";
import productJson from "./mocks/products.json";

import Header from "./components/Header";
import Footer from "./components/Footer/Footer";

import { useFilters } from "./hooks/useFilter";
import Cart from "./components/Cart/Cart";

import { CartProvider } from "./context/cart";

const initialProducts = productJson.products;

function App() {
  const { filterProducts } = useFilters();
  const filteredProducts = filterProducts(initialProducts);

  return (
    <CartProvider>
      <Header></Header>
      <Cart />
      <Products products={filteredProducts} />
      <Footer></Footer>
    </CartProvider>
  );
}

export default App;
