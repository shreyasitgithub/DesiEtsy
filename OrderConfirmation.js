import React from "react";
import { useNavigate } from "react-router-dom";
import "./OrderConfirmation.css";

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const order = JSON.parse(localStorage.getItem("lastOrder"));

  if (!order) {
    return (
      <div className="order-confirm-container">
        <h2>No order found</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div className="order-confirm-container">
      <h2>Order Placed Successfully!</h2>
      <p><strong>Name:</strong> {order.name}</p>
      <p><strong>Address:</strong> {order.address}</p>
      <p><strong>Phone:</strong> {order.phone}</p>

      <h3>Items:</h3>
      <ul>
        {order.items.map((item) => (
          <li key={item._id}>
            {item.name} x {item.quantity} = ₹{item.price * item.quantity}
          </li>
        ))}
      </ul>
      <h3>Total: ₹{order.total}</h3>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
};

export default OrderConfirmation;
