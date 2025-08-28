import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: ""
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("description", formData.description);
      data.append("price", formData.price);
      if (image) data.append("image", image);

      await axios.post("http://localhost:5000/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      setMessage("Product added successfully!");
      setFormData({ name: "", description: "", price: "" });
      setImage(null);
    } catch (error) {
      setMessage("Error adding product.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} /><br />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea><br />
        <input name="price" placeholder="Price" value={formData.price} onChange={handleChange} /><br />
        <input type="file" onChange={handleImageChange} /><br />
        <button type="submit">Add Product</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default AddProduct;
