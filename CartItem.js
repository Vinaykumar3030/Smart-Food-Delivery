import React from "react";

/**
 * CartItem Component - Displays individual items in cart with quantity controls
 * Uses composition pattern for reusability
 */
function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const itemTotal = item.price * item.qty;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} className="cart-item-img" />
      </div>
      
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-restaurant">{item.restaurantName}</p>
        <p className="cart-item-price">₹{item.price} each</p>
      </div>

      <div className="cart-item-quantity-control">
        <button 
          className="qty-btn"
          onClick={() => onDecrease(item.id)}
          title="Decrease quantity"
        >
          −
        </button>
        <input 
          type="number" 
          className="qty-input" 
          value={item.qty}
          min="1"
          readOnly
        />
        <button 
          className="qty-btn"
          onClick={() => onIncrease(item.id)}
          title="Increase quantity"
        >
          +
        </button>
      </div>

      <div className="cart-item-total">
        <span className="total-price">₹{itemTotal}</span>
      </div>

      <button 
        className="remove-btn"
        onClick={() => onRemove(item.id)}
        title="Remove item"
      >
        ✕
      </button>
    </div>
  );
}

export default CartItem;
