import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cartItems, setCartItems, removeFromCart } = useContext(CartContext);

  // Increase quantity
  const increaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && (item.quantity || 1) > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Subtotal, tax, total
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="cart-container">
      <div className="cart-items">
        <h2>Cart Items ({cartItems.length})</h2>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-card">
              {/* LEFT SIDE */}
              <div className="cart-left">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                <div className="cart-info">
                  <h4 className="cart-name">{item.name}</h4>
                  <p className="cart-price">₹{item.price}</p>

                  <div className="cart-qty">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity || 1}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="cart-right">
                <p className="cart-total">
                  ₹{item.price * (item.quantity || 1)}
                </p>

                <button
                  className="cart-del-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <img
                    src="/images/del.png"
                    alt="Delete"
                    className="del-icon"
                  />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ORDER SUMMARY */}
      {cartItems.length > 0 && (
        <div className="order-summary">
          <h3>Order Summary</h3>
          <p>Subtotal: ₹{subtotal}</p>
          <p>Tax (8%): ₹{tax.toFixed(2)}</p>
          <h4>Total: ₹{total.toFixed(2)}</h4>

          <button className="checkout-btn">Proceed to Checkout</button>
          <button className="continue-btn">Continue Shopping</button>
          <p className="secure-text">🔒 Secure Checkout</p>
        </div>
      )}
    </div>
  );
}

export default Cart;
