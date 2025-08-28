import React, { useEffect, useState } from "react";
import "./AdminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Mock orders (replace with API later)
    setOrders([
      { id: 1, customer: "Rahul", product: "Wall Art", status: "Pending" },
      { id: 2, customer: "Sneha", product: "Clay Diya", status: "Delivered" },
    ]);
  }, []);

  return (
    <div className="admin-orders-container">
      <h2 className="admin-orders-title">📑 Admin Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>{order.product}</h3>
              <p>Customer: {order.customer}</p>
              <span className={`status ${order.status.toLowerCase()}`}>
                {order.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
