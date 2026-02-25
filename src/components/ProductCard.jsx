import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  // Add to Cart handler
  const handleClick = () => {
    onAddToCart(product);
    alert(`✅ ${product.name} has been added to your cart!`);
  };

  // Navigate to ProductView page
  const handleView = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <img src={product.image} alt={product.name} className="product-image" />

      {/* Product Info */}
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">₹{product.price}</p>

      {/* Buttons */}
      <div className="buttons">
        <button className="add-to-cart-btn" onClick={handleClick}>
          <img
            src="/images/shopping-cart.png"
            alt="Cart Icon"
            className="cart-icon"
          />
          Add to Cart
        </button>
        <button className="view" onClick={handleView}>
          View Product
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
