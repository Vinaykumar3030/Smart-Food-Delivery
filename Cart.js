import React from "react";
import CartItem from "./CartItem";

/**
 * Cart Component - Displays all items in cart
 * Uses CartItem sub-component for each item (composition)
 * Can be composed with OrderForm to create checkout flow
 */
function Cart({
  cartItems,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveItem,
  onCheckout,
  isCheckoutDisabled = false
}) {
  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = cartItems.length > 0 ? 50 : 0;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryFee + tax;

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart-section">
        <div className="empty-cart-content">
          <div className="empty-cart-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add delicious food items to your cart to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart ({cartItems.length} items)</h2>
      
      <div className="cart-items-list">
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={onIncreaseQty}
            onDecrease={onDecreaseQty}
            onRemove={onRemoveItem}
          />
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Fee:</span>
          <span>₹{deliveryFee.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Tax (5%):</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
      </div>

      <div className="cart-actions">
        <button
          className="checkout-btn"
          onClick={onCheckout}
          disabled={isCheckoutDisabled}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
