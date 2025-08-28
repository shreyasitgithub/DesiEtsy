import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetail.css";

// Mock data for demo
const mockProducts = [
  { _id: "1", name: "Clay Diya", price: 150, image: "/uploads/diya.jpg", description: "Beautiful handmade clay diya." },
  { _id: "2", name: "Wall Art", price: 500, image: "/uploads/wallart.jpg", description: "Traditional Indian wall art." },
  { _id: "3", name: "Wooden Toy", price: 350, image: "/uploads/toy.jpg", description: "Eco-friendly wooden toy." }
];

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = mockProducts.find((p) => p._id === id);

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="product-detail-container">
      <img src={product.image} alt={product.name} className="detail-image" />
      <div className="detail-info">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <h3>₹{product.price}</h3>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
};

export default ProductDetail;
