import React, { useContext } from "react";
import { useLocation, useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./ProductView.css";

function ProductView() {
  const location = useLocation();
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  let product = location.state?.product;

  // Fallback product data (only if direct URL access)
  if (!product) {
    const products = [
      {
        id: 1,
        image: "/images/headphones.jpg",
        name: "Premium Wireless Headphones",
        price: 299.99,
        stock: 45,
        description:
          "Experience premium quality with the Premium Wireless Headphones. This exceptional audio product combines cutting-edge technology with elegant design. Perfect for both professional and personal use, it delivers outstanding performance and reliability.",
        features: [
          "Premium build quality with attention to detail",
          "Latest technology for superior performance",
          "1-year manufacturer warranty included",
          "Free shipping and easy returns",
        ],
        delivery: "🚚 Delivery in 3–5 business days",
        discount: "🎁 10% off with coupon SAVE10",
      },
    ];
    product = products.find((p) => p.id === parseInt(id));
  }

  if (!product) return <p>Product not found.</p>;

  const handleAdd = () => {
    addToCart(product);
    alert(`✅ ${product.name} has been added to your cart!`);
  };

  return (
    <div className="product-view-container">
      {/* LEFT SIDE IMAGE */}
      <div className="product-view-left">
        <img src={product.image} alt={product.name} className="product-view-image" />
      </div>

      {/* RIGHT SIDE DETAILS */}
      <div className="product-view-right">
        <h2 className="product-title">{product.name}</h2>
        <p className="product-price">₹{product.price}</p>
        <p className="stock-info">In Stock ({product.stock} available)</p>

        <h3>Product Description</h3>
        <p className="product-description">{product.description}</p>

        <h3>Key Features</h3>
        {product.features?.length ? (
          <ul className="product-features">
            {product.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        ) : (
          <p>No features listed.</p>
        )}

        {/* Delivery Info */}
        {product.delivery && <p className="delivery-info">{product.delivery}</p>}

        {/* Discount Info */}
        {product.discount && <p className="discount-info">{product.discount}</p>}

        {/* Add to Cart Button */}
        <button className="add-to-cart-btn2" onClick={handleAdd}>
          <img src="/images/shopping-cart.png" alt="Cart Icon" className="cart-icon" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductView;
