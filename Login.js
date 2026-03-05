import React, { useState } from "react";

/**
 * Login Component with Food Gallery
 * Displays Andhra Pradesh food items to showcase available cuisine
 * Uses controlled form inputs for login credentials
 */
const foodItemsGallery = [
  { name: "Idli", image: "/images/idli.png", description: "Soft South Indian steamed cake" },
  { name: "Biryani", image: "/images/chicken biryani.png", description: "Fragrant rice with spices" },
  { name: "Dosa", image: "/images/dosa.png", description: "Crispy fermented crepe" },
  { name: "Masala Dosa", image: "/images/masala dosa.png", description: "Dosa with spiced filling" },
  { name: "Uttapam", image: "/images/utthapam.png", description: "Thick savory pancake" },
];

function Login({ handleLogin, setPage }) {
  // Controlled form state
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");

  // Handle input changes - controlled component pattern
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError(""); // Clear error on input change
  };

  // Handle login submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please fill in all fields");
      return;
    }
    
    if (form.phone.length < 10) {
      setError("Phone number must be at least 10 digits");
      return;
    }
    
    // Check against registered user
    const registered = JSON.parse(localStorage.getItem("registeredUser"));
    if (
      registered &&
      registered.name === form.name &&
      registered.phone === form.phone
    ) {
      handleLogin(registered);
    } else {
      setError("Invalid credentials! Please create an account first.");
    }
  };

  return (
    <div className="login-container">
      {/* Restaurant Banner */}
      <div className="restaurant-banner">
        <div className="banner-overlay">
          <div className="banner-content">
            <h1>🍽️ Smart Food Delivery</h1>
            <p>Order Delicious Andhra Pradesh Cuisine</p>
            <p className="banner-subtitle">Fast, Fresh, and Delivered to Your Door</p>
          </div>
        </div>
      </div>

      {/* Food Items Gallery - Showcase available cuisine */}
      <div className="food-gallery-section">
        <h2>Popular Food Items</h2>
        <p className="gallery-subtitle">Explore authentic Andhra Pradesh cuisine</p>
        <div className="food-gallery">
          {foodItemsGallery.map((item, index) => (
            <div key={`${item.name}-${index}`} className="gallery-item">
              <div className="gallery-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="gallery-item-content">
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Login Form */}
      <div className="auth-form-section">
        <div className="login-card">
          <h2>Welcome Back! 👤</h2>
          <p className="form-subtitle">Login to your account</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input 
                id="name"
                name="name" 
                placeholder="Enter your full name" 
                required 
                onChange={handleChange}
                value={form.name}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input 
                id="phone"
                name="phone" 
                placeholder="Enter your phone number" 
                required 
                onChange={handleChange}
                value={form.phone}
                className="form-input"
              />
            </div>

            <button type="submit" className="login-btn">Login Now</button>
          </form>

          {error && <p className="error-message">{error}</p>}

          <div className="form-footer">
            <p>New to Smart Food Delivery? 
              <span 
                onClick={() => setPage("register")} 
                className="signup-link"
              >
                Create Account
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;