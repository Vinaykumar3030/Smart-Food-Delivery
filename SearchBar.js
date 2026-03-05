import React from "react";

/**
 * SearchBar Component - Controlled input component managed by parent state
 * Enables real-time search functionality and filtering
 */
function SearchBar({ searchQuery, onSearchChange, placeholder = "Search restaurants or food items..." }) {
  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search"
        />
        <span className="search-icon">🔍</span>
      </div>
    </div>
  );
}

export default SearchBar;
