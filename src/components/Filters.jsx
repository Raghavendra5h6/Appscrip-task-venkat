import React, { useState } from "react";
import { filterData } from "../filterData"; // import filterData

const FilterPanel = () => {
  const [selectedFilters, setSelectedFilters] = useState({});
  const [visible, setVisible] = useState(true); // toggle visibility

  const toggleOption = (category, option) => {
    setSelectedFilters((prev) => {
      const categoryFilters = prev[category] || [];
      if (categoryFilters.includes(option)) {
        return { ...prev, [category]: categoryFilters.filter((o) => o !== option) };
      } else {
        return { ...prev, [category]: [...categoryFilters, option] };
      }
    });
  };

  const selectAll = (category) => {
    const options = filterData.find((f) => f.category === category).options.map((o) => o.name);
    setSelectedFilters((prev) => ({ ...prev, [category]: options }));
  };

  const unselectAll = (category) => {
    setSelectedFilters((prev) => ({ ...prev, [category]: [] }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "300px" }}>
      {/* Toggle Button */}
      <button
        onClick={() => setVisible(!visible)}
        style={{
          marginBottom: "10px",
          padding: "8px 12px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
        }}
      >
        {visible ? "Hide Filters ▲" : "Show Filters ▼"}
      </button>

      {/* Filters Section */}
      <div
        style={{
          maxHeight: visible ? "1000px" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        {filterData.map((filter) => (
          <div key={filter.category} style={{ marginBottom: "20px" }}>
            <h4>{filter.category}</h4>
            <button onClick={() => selectAll(filter.category)} style={{ marginRight: "5px" }}>
              All
            </button>
            <button onClick={() => unselectAll(filter.category)}>Unselect All</button>
            <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
              {filter.options.map((opt) => (
                <li key={opt.name} style={{ marginBottom: "5px" }}>
                  <label>
                    <input
                      type="checkbox"
                      checked={selectedFilters[filter.category]?.includes(opt.name) || false}
                      onChange={() => toggleOption(filter.category, opt.name)}
                    />{" "}
                    {opt.name} ({opt.count})
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilterPanel;
