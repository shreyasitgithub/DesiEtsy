import React, { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext"; // import cart context
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); // get addToCart from context

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get("/products");
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          setProducts([
            { _id: "1", name: "Clay Diya", price: 150, image: "/uploads/diya.jpg" },
            { _id: "2", name: "Wall Art", price: 500, image: "/uploads/wallart.jpg" },
            { _id: "3", name: "Wooden Toy", price: 350, image: "/uploads/toy.jpg" }
          ]);
        }
      } catch (err) {
        console.error("Error fetching products, using mock:", err);
        setProducts([
          { _id: "1", name: "Clay Diya", price: 150, image: "/uploads/clay-diya.jpg" },
          { _id: "2", name: "Wall Art", price: 500, image: "/uploads/wall-art.jpg" },
          { _id: "3", name: "Wooden Toy", price: 350, image: "/uploads/wooden-toy.jpg" }
        ]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <h2 className="home-title">DesiEtsy Products</h2>
      <div className="product-list">
        {products.length > 0 ? (
          products.map((p) => (
            <ProductCard key={p._id} product={p} onAdd={addToCart} />
          ))
        ) : (
          <p className="no-products">No products available</p>
        )}
      </div>
    </div>
  );
};

export default Home;
