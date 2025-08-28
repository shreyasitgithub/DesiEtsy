import React from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <div className="product-card">
      <div className="product-clickable" onClick={handleNavigate}>
        <img src={product.image} alt={product.name} className="product-img" />
        <h3 className="product-name">{product.name}</h3>
      </div>
      <p className="product-price">₹{product.price}</p>
      <button className="add-btn" onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
