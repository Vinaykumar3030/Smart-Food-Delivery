import React, { useState } from "react";

/**
 * Register Component with Food Gallery
 * Allows new users to create accounts
 * Uses controlled form inputs with validation
 */
const foodItemsGallery = [
  { name: "Idli", image: "/images/idli.png", description: "Soft South Indian steamed cake" },
  { name: "Biryani", image: "/images/chicken biryani.png", description: "Fragrant rice with spices" },
  { name: "Dosa", image: "/images/dosa.png", description: "Crispy fermented crepe" },
  { name: "Masala Dosa", image: "/images/masala dosa.png", description: "Dosa with spiced filling" },
  { name: "Uttapam", image: "/images/utthapam.png", description: "Thick savory pancake" },
];

function Register({ setPage }) {
  // Controlled form state for registration
  const [form, setForm] = useState({ name: "", gmail: "", phone: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Handle input changes - controlled component
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError(""); // Clear error on input change
  };

  // Handle registration submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!form.name.trim() || !form.gmail.trim() || !form.phone.trim()) {
      setError("Please fill in all fields");
      return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.gmail)) {
      setError("Please enter a valid email address");
      return;
    }
    
    // Validate phone number
    if (form.phone.length < 10) {
      setError("Phone number must be at least 10 digits");
      return;
    }
    
    // Check if user already exists
    const existingUser = JSON.parse(localStorage.getItem("registeredUser"));
    if (existingUser) {
      setError("An account already exists. Please login.");
      return;
    }
    
    // Save new user
    localStorage.setItem("registeredUser", JSON.stringify(form));
    setSuccess(true);
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      setPage("login");
    }, 2000);
  };

  return (
    <div className="login-container">
      {/* Restaurant Banner */}
      <div className="restaurant-banner">
        <div className="banner-overlay">
          <div className="banner-content">
            <h1>🍽️ Smart Food Delivery</h1>
            <p>Order Delicious Andhra Pradesh Cuisine</p>
            <p className="banner-subtitle">Join our growing community of food lovers</p>
          </div>
        </div>
      </div>

      {/* Food Items Gallery */}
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

      {/* Register Form */}
      <div className="auth-form-section">
        <div className="login-card">
          <h2>Create Your Account 🎉</h2>
          <p className="form-subtitle">Join us to order delicious food</p>
          
          {success && (
            <div className="success-message">
              ✓ Registration successful! Redirecting to login...
            </div>
          )}
          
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
              <label htmlFor="gmail">Email Address</label>
              <input 
                id="gmail"
                name="gmail" 
                type="email"
                placeholder="Enter your email address" 
                required 
                onChange={handleChange}
                value={form.gmail}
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

            <button type="submit" className="login-btn" disabled={success}>
              {success ? "Registered!" : "Create Account"}
            </button>
          </form>

          {error && <p className="error-message">{error}</p>}

          <div className="form-footer">
            <p>Already have an account? 
              <span 
                onClick={() => setPage("login")} 
                className="signup-link"
              >
                Login here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;