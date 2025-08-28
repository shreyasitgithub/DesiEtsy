import React from "react";
import { useCart } from "../context/CartContext";
import "./MyOrders.css";

const MyOrders = () => {
  const { orders } = useCart();

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet. Start shopping!</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <h3>Order #{order.id}</h3>
              <p>Date: {order.date}</p>
              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item._id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <h4>Total: ₹{order.total}</h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
