import React, { useState } from "react";
// import "./HeroSection.css";

export default function HeroSection() {
  const [filtersVisible, setFiltersVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState("RECOMMENDED");

  const filters = ["Category A", "Category B", "Category C", "Category D"];
  const sortOptions = ["RECOMMENDED", "Newest first", "Popular", "Price: High to Low", "Price: Low to High"];

  return (
    <section className="hero-section">
      {/* Hero Text */}
      <div className="hero-text">
        <h1>EXPLORE PRODUCTS</h1>
        <p>
          Discover a variety of products tailored to your preferences. Browse, filter, and sort to find exactly what you need.
        </p>
      </div>

      {/* Filters & Sort Section */}
      <div className="second-half">
        <div className="item-count">Total Items: 3425</div>

        {/* Filters */}
        <div className="filters-container">
          <button
            className="toggle-filters-btn"
            onClick={() => setFiltersVisible(!filtersVisible)}
          >
            {filtersVisible ? "Hide Filters" : "Show Filters"}
          </button>

          {filtersVisible && (
            <div className="filters">
              <h3>Filters</h3>
              <div className="filter-chips">
                {filters.map((filter) => (
                  <span key={filter} className="filter-chip">{filter}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sort Section */}
        <div className="sort-section">
          <h3>Sort By</h3>
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            {sortOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
