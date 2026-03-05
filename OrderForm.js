import React from "react";

/**
 * OrderForm Component - Controlled form component
 * All input values are managed through parent's state (lifted state pattern)
 * This enables validation, real-time updates, and consistent state management
 */
function OrderForm({ formData, onFormChange, onSubmit, isLoading = false }) {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onFormChange({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validation
    if (!formData.deliveryAddress.trim()) {
      alert("Please enter delivery address");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      alert("Please enter valid phone number (10+ digits)");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      alert("Please enter valid email address");
      return;
    }
    onSubmit();
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <div className="form-section">
        <h3>Delivery Information</h3>
        
        <div className="form-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter 10-digit phone number"
            pattern="\d{10,}"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="form-input"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="deliveryAddress">Delivery Address *</label>
          <textarea
            id="deliveryAddress"
            name="deliveryAddress"
            value={formData.deliveryAddress}
            onChange={handleInputChange}
            className="form-textarea"
            placeholder="Enter complete delivery address"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="specialInstructions">Special Instructions (Optional)</label>
          <textarea
            id="specialInstructions"
            name="specialInstructions"
            value={formData.specialInstructions}
            onChange={handleInputChange}
            className="form-textarea"
            placeholder="Any special delivery instructions or dietary preferences"
            rows="3"
          />
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod">Payment Method *</label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleInputChange}
            className="form-select"
            required
          >
            <option value="">Select payment method</option>
            <option value="upi">UPI</option>
            <option value="credit">Credit Card</option>
            <option value="debit">Debit Card</option>
            <option value="cod">Cash on Delivery</option>
          </select>
        </div>
      </div>

      <div className="form-actions">
        <button 
          type="submit" 
          className="submit-btn"
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Place Order"}
        </button>
      </div>
    </form>
  );
}

export default OrderForm;
