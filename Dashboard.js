import React, { useState, useMemo } from "react";
import FoodCard from "./FoodCard";
import SearchBar from "./SearchBar";
import Cart from "./Cart";
import OrderForm from "./OrderForm";

/**
 * LIFTED STATE PATTERN: Dashboard is the parent component that manages all shared state
 * This creates a single source of truth for:
 * - Cart items
 * - Search queries
 * - Selected restaurant
 * - Order form data
 * 
 * All child components (FoodCard, SearchBar, Cart, OrderForm) receive data via props
 * and call parent handlers for updates, ensuring data flow is top-down consistent
 */

const restaurants = [
  { id: 1, name: "Paradise Biryani", cuisine: "Biryani" },
  { id: 2, name: "Bawarchi", cuisine: "Biryani" },
  { id: 3, name: "Saravana Bhavan", cuisine: "South Indian" },
  { id: 4, name: "Amma Chethi Vanta", cuisine: "Andhra Cuisine" },
  { id: 5, name: "Hyderabadi Kebabs", cuisine: "Kebabs" },
  { id: 6, name: "Andhra Spice House", cuisine: "Andhra Cuisine" },
  { id: 7, name: "Hotel Ravi", cuisine: "Multi Cuisine" },
];

const foodItems = [
  // Paradise Biryani (Restaurant 1)
  { id: 1, name: "Chicken Biryani", price: 250, restaurantId: 1, image: "/images/chicken biryani.png" },
  { id: 2, name: "Mutton Biryani", price: 300, restaurantId: 1, image: "/images/mutton biryani.png" },
  { id: 3, name: "Egg Biryani", price: 180, restaurantId: 1, image: "/images/egg biryani.png" },
  { id: 4, name: "Paneer Biryani", price: 220, restaurantId: 1, image: "/images/paneer biryani.png" },
  { id: 5, name: "Vegetable Biryani", price: 160, restaurantId: 1, image: "/images/vegetable biryani.png" },
  { id: 6, name: "Dum Biryani", price: 280, restaurantId: 1, image: "/images/dum biryani.png" },
  { id: 7, name: "Haleem", price: 150, restaurantId: 1, image: "/images/haleem.png" },
  { id: 9, name: "Kebab Platter", price: 280, restaurantId: 1, image: "/images/kebab platter.png" },
  
  // Bawarchi (Restaurant 2)
  { id: 11, name: "Chicken Biryani", price: 240, restaurantId: 2, image: "/images/chicken biryani.png" },
  { id: 15, name: "Butter Chicken", price: 220, restaurantId: 2, image: "/images/butter chicken.png" },
  
  // Saravana Bhavan (Restaurant 3)
  { id: 21, name: "Idli", price: 40, restaurantId: 3, image: "/images/idli.png" },
  { id: 22, name: "Dosa", price: 60, restaurantId: 3, image: "/images/dosa.png" },
  { id: 23, name: "Masala Dosa", price: 80, restaurantId: 3, image: "/images/masala dosa.png" },
  { id: 24, name: "Uttapam", price: 70, restaurantId: 3, image: "/images/utthapam.png" },
  { id: 25, name: "Sambar", price: 30, restaurantId: 3, image: "/images/sambar.png" },
  { id: 27, name: "Vada", price: 35, restaurantId: 3, image: "/images/vada.png" },
  { id: 28, name: "Pongal", price: 50, restaurantId: 3, image: "/images/pongal.png" },
  { id: 30, name: "Filter Coffee", price: 25, restaurantId: 3, image: "/images/filter coffee.png" },
  
  // Amma Chethi Vanta (Restaurant 4)
  { id: 31, name: "Guntur Chicken", price: 200, restaurantId: 4, image: "/images/guntur chicken.png" },
  { id: 32, name: "Gongura Curry", price: 180, restaurantId: 4, image: "/images/gongura.png" },
  { id: 33, name: "Andhra Fish Curry", price: 220, restaurantId: 4, image: "/images/andhra fish curry.png" },
  { id: 35, name: "Puri", price: 35, restaurantId: 4, image: "/images/puri.png" },
  { id: 36, name: "Pesarattu", price: 60, restaurantId: 4, image: "/images/peserattu.png" },
  { id: 38, name: "Bendakaya Fry", price: 110, restaurantId: 4, image: "/images/bendakaya fry.png" },
  { id: 39, name: "Gutti Vankaya", price: 120, restaurantId: 4, image: "/images/gutti vankaya.png" },
  
  // Hyderabadi Kebabs (Restaurant 5)
  { id: 46, name: "Chicken Tikka", price: 150, restaurantId: 5, image: "/images/chicken tikka.png" },
  { id: 47, name: "Paneer Tikka", price: 140, restaurantId: 5, image: "/images/paneer tikka.png" },
  { id: 48, name: "Grilled Fish", price: 210, restaurantId: 5, image: "/images/grilled fish.png" },
  
  // Andhra Spice House (Restaurant 6)
  { id: 51, name: "Pappu", price: 60, restaurantId: 6, image: "/images/pappu.png" },
  { id: 55, name: "Dry Fish Curry", price: 150, restaurantId: 6, image: "/images/dry fish curry.png" },
  { id: 60, name: "Buttermilk", price: 30, restaurantId: 6, image: "/images/butter milk.png" },
  
  // Hotel Ravi (Restaurant 7)
  { id: 63, name: "Upma", price: 45, restaurantId: 7, image: "/images/upma.png" },
  { id: 65, name: "Sandwich", price: 70, restaurantId: 7, image: "/images/sandwich.png" },
  { id: 66, name: "Parotta", price: 30, restaurantId: 7, image: "/images/parotta.png" },
  { id: 69, name: "Omelets", price: 65, restaurantId: 7, image: "/images/omelets.png" },
  { id: 70, name: "Tea/Coffee", price: 25, restaurantId: 7, image: "/images/tea.png" }
];

function Dashboard({ user, handleLogout }) {
  // ===== LIFTED STATE - All shared state managed at parent level =====
  
  // Search state - controls both restaurant and menu search
  const [searchQuery, setSearchQuery] = useState("");
  
  // Restaurant and menu display state
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  
  // Item detail view state
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Cart state - single source of truth for all cart operations
  const [cart, setCart] = useState([]);
  
  // Order form state - controlled form inputs
  const [orderForm, setOrderForm] = useState({
    fullName: user?.name || "",
    phone: user?.phone || "",
    email: "",
    deliveryAddress: "",
    specialInstructions: "",
    paymentMethod: "",
  });
  
  // UI state
  const [showMenu, setShowMenu] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // derived data through memoization
  const filteredRestaurants = useMemo(() => {
    return restaurants.filter(r =>
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const filteredFood = useMemo(() => {
    let items = foodItems;
    if (selectedRestaurant) {
      items = items.filter(f => f.restaurantId === selectedRestaurant);
    }
    if (searchQuery) {
      const selectedRest = restaurants.find(r => r.id === selectedRestaurant);
      items = items.filter(f =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        selectedRest?.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return items;
  }, [searchQuery, selectedRestaurant]);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    const restaurantName = restaurants.find(r => r.id === item.restaurantId)?.name;
    if (existing) {
      setCart(cart.map(c =>
        c.id === item.id ? { ...c, qty: c.qty + 1 } : c
      ));
    } else {
      setCart([...cart, { ...item, restaurantName, qty: 1 }]);
    }
  };

  const increaseQty = (itemId) => {
    setCart(cart.map(c =>
      c.id === itemId ? { ...c, qty: c.qty + 1 } : c
    ));
  };

  const decreaseQty = (itemId) => {
    setCart(cart.map(c =>
      c.id === itemId ? { ...c, qty: Math.max(0, c.qty - 1) } : c
    ).filter(c => c.qty > 0));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(c => c.id !== itemId));
  };

  const handleFormChange = (newForm) => {
    setOrderForm(newForm);
  };

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const handlePlaceOrder = () => {
    const order = {
      id: Date.now(),
      user: user.name,
      items: cart,
      deliveryInfo: orderForm,
      total: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      date: new Date().toLocaleString(),
    };
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
      setShowCheckout(false);
      setOrderPlaced(false);
      setOrderForm({
        fullName: user?.name || "",
        phone: user?.phone || "",
        email: "",
        deliveryAddress: "",
        specialInstructions: "",
        paymentMethod: "",
      });
    }, 2000);
  };
// Show order success message
  if (orderPlaced) {
    return (
      <div className="dashboard">
        <div className="order-success-container">
          <div className="success-icon">✓</div>
          <h2>Order Placed Successfully!</h2>
          <p>Your order has been confirmed. You will receive it soon.</p>
          <div className="order-details">
            <p><strong>Order ID:</strong> {Date.now()}</p>
            <p><strong>Items:</strong> {cart.length}</p>
            <p><strong>Delivery Address:</strong> {orderForm.deliveryAddress}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* ===== HEADER WITH USER PROFILE ===== */}
      <div className="dashboard-header">
        <div className="header-left">
          <h2>Welcome, {user.name}! 👋</h2>
          <SearchBar 
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            placeholder="Search restaurants or menu items..."
          />
        </div>
        <div className="options-menu">
          <button 
            className="options-btn" 
            onClick={() => setShowMenu(!showMenu)}
            title="Menu options"
          >
            ☰ Menu
          </button>
          {showMenu && (
            <div className="dropdown-menu">
              <button className="logout-btn" onClick={handleLogout}>
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== ITEM DETAIL OVERLAY - Modal view for selected item ===== */}
      {selectedItem && (
        <div className="item-detail-overlay" onClick={() => setSelectedItem(null)}>
          <div className="item-detail-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-btn" 
              onClick={() => setSelectedItem(null)}
              title="Close"
            >
              ✕
            </button>
            <img 
              src={selectedItem.image} 
              alt={selectedItem.name} 
              className="item-detail-image" 
            />
            <div className="item-detail-content">
              <h2>{selectedItem.name}</h2>
              <p className="detail-restaurant">
                {restaurants.find(r => r.id === selectedItem.restaurantId)?.name}
              </p>
              <p className="item-detail-price">Price: ₹{selectedItem.price}</p>
              <p className="item-description">
                Fresh and delicious {selectedItem.name} prepared with authentic spices
              </p>
              <button 
                className="add-to-cart-btn"
                onClick={() => {
                  addToCart(selectedItem);
                  setSelectedItem(null);
                }}
              >
                ➕ Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== CHECKOUT OVERLAY - Controlled form for order ===== */}
      {showCheckout && (
        <div className="checkout-overlay" onClick={() => setShowCheckout(false)}>
          <div className="checkout-card" onClick={(e) => e.stopPropagation()}>
            <button 
              className="close-btn"
              onClick={() => setShowCheckout(false)}
              title="Close"
            >
              ✕
            </button>
            <div className="checkout-content">
              <div className="checkout-left">
                <OrderForm 
                  formData={orderForm}
                  onFormChange={handleFormChange}
                  onSubmit={handlePlaceOrder}
                />
              </div>
              <div className="checkout-right">
                <div className="order-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-items">
                    {cart.map(item => (
                      <div key={item.id} className="summary-item">
                        <span>{item.name} x{item.qty}</span>
                        <span>₹{(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="summary-total">
                    <strong>Total: ₹{cart.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== MAIN CONTENT AREA ===== */}
      <div className="dashboard-content">
        {/* Restaurant Selection Section */}
        <div className="restaurant-section">
          <h3>🏪 Select Restaurant</h3>
          <div className="restaurant-buttons">
            <button 
              className={`restaurant-btn ${selectedRestaurant === null ? 'active' : ''}`}
              onClick={() => {
                setSelectedRestaurant(null);
                setSearchQuery("");
              }}
            >
              All Restaurants
            </button>
            {filteredRestaurants.map(r => (
              <button 
                key={r.id}
                className={`restaurant-btn ${selectedRestaurant === r.id ? 'active' : ''}`}
                onClick={() => setSelectedRestaurant(r.id)}
                title={r.cuisine}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Section - Using reusable FoodCard component with unique keys */}
        <div className="menu-section">
          <h3>🍽️ Menu Items 
            {selectedRestaurant && ` - ${restaurants.find(r => r.id === selectedRestaurant)?.name}`}
          </h3>
          <div className="food-items-grid">
            {filteredFood.length > 0 ? (
              filteredFood.map(item => (
                <FoodCard 
                  key={item.id}
                  item={item}
                  onViewDetails={setSelectedItem}
                  onAddToCart={addToCart}
                />
              ))
            ) : (
              <div className="no-items-message">
                <p>No food items found matching your search.</p>
              </div>
            )}
          </div>
        </div>

        {/* Cart Section - Using composed Cart component */}
        <div className="cart-display-section">
          <Cart
            cartItems={cart}
            onIncreaseQty={increaseQty}
            onDecreaseQty={decreaseQty}
            onRemoveItem={removeFromCart}
            onCheckout={handleCheckout}
            isCheckoutDisabled={cart.length === 0}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;