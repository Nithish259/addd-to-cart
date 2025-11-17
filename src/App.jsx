import { useEffect, useState } from "react";
import "./App.css";
import NavBar from "./Components/NavBar";
import Products from "./Components/Products";
import Footer from "./Components/Footer";
import CartModal from "./Components/CartModal";

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  function handleCart(item) {
    if (cartItems.includes(item)) {
      alert("Item already exists in cart");
    } else {
      setCartItems((prev) => [...prev, item]);
    }
  }

  function removeCartItems(itemId) {
    setCartItems((prev) => prev.filter((p) => p.id !== itemId));
  }

  async function getProducts() {
    const data = await fetch("https://fakestoreapi.com/products/");
    const res = await data.json();
    setProducts(res);
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-blue-100 to-red-100 relative">
      <NavBar length={cartItems.length} onClick={() => setCartOpen(true)} />

      <Products data={products} handleCart={handleCart} cartItems={cartItems} />
      <Footer />

      {/* MODAL */}
      {cartOpen && (
        <CartModal
          cartItems={cartItems}
          removeCartItems={removeCartItems}
          closeModal={() => setCartOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
