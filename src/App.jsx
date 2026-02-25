import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import ProductView from "./pages/ProductView";  
import { CartProvider } from "./context/CartContext";
import "./App.css";


function App() {
  const [cartItems, setCartItems] = useState([]);


  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  return (
    <CartProvider>
      <div className="App">
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Products />} />

            <Route path="/product/:id" element={<ProductView onAddToCart={addToCart} />} />

            <Route path="/cart" element={<Cart />} />
          </Routes>

        </Router>
      </div>
    </CartProvider>
  );
}

export default App;
