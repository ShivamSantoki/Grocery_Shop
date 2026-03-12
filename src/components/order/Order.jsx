import React, { useState } from "react";
import "./Order.css"; // Import the external CSS

const Order = () => {
  // Sample product data
  const [cart, setCart] = useState([
    { id: 1, name: "Apple", price: 2.99, quantity: 2 },
    { id: 2, name: "Banana", price: 1.49, quantity: 3 },
    { id: 3, name: "Milk", price: 3.99, quantity: 1 },
    { id: 4, name: "Bread", price: 2.49, quantity: 2 },
  ]);

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  // Handle order placement
  const handleOrder = () => {
    alert("Order placed successfully!");
    setCart([]); // Clear the cart after placing an order
  };

  return (
    <div className="order-container">
      <h1 className="order-title">Your Order</h1>
      {cart.length > 0 ? (
        <div className="order-summary">
          <ul className="order-list">
            {cart.map((item) => (
              <li key={item.id} className="order-item">
                <span>{item.name} (x{item.quantity})</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="order-total">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
          </div>
          <button className="order-btn" onClick={handleOrder}>
            Place Order
          </button>
        </div>
      ) : (
        <p className="empty-cart">Your cart is empty!</p>
      )}
    </div>
  );
};

export default Order;