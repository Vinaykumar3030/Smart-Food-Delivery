import React from "react";

/**
 * FoodCard Component - Reusable card component built through composition
 * Uses props pattern instead of inheritance for flexibility
 * Each food item gets a unique key from parent for React optimization
 */
function FoodCard({ item, onViewDetails, onAddToCart, isCartItem = false }) {
  return (
    <div className="food-card">
      <div className="food-card-image">
        <img src={item.image} alt={item.name} className="food-image" />
      </div>
      <div className="food-card-content">
        <h4 className="food-name">{item.name}</h4>
        <p className="food-restaurant">{item.restaurantName}</p>
        <p className="food-price">₹{item.price}</p>
        
        {isCartItem && (
          <div className="cart-item-quantity">
            <span className="quantity-badge">{item.qty}</span>
            <span className="quantity-label">items</span>
          </div>
        )}
        
        <div className="food-card-actions">
          <button 
            className="view-details-btn"
            onClick={() => onViewDetails(item)}
            title="View Details"
          >
            View Details
          </button>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(item)}
            title="Add to Cart"
          >
            {isCartItem ? "Add More" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
