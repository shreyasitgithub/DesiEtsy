import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (!name || !address || !phone) {
      alert("Please fill all details");
      return;
    }

    const order = {
      name,
      address,
      phone,
      items: cart,
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    };

    // ✅ Save mock order to localStorage
    localStorage.setItem("lastOrder", JSON.stringify(order));

    clearCart();
    navigate("/order-confirmation");
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div className="checkout-form">
            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

            <label>Address:</label>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} />

            <label>Phone:</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <h3>Order Summary</h3>
          <ul>
            {cart.map((item) => (
              <li key={item._id}>
                {item.name} x {item.quantity} = ₹{item.price * item.quantity}
              </li>
            ))}
          </ul>
          <h3>Total: ₹{cart.reduce((acc, item) => acc + item.price * item.quantity, 0)}</h3>

          <button className="place-order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
