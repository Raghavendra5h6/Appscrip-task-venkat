import React, { useState } from "react";

// Sample filter data
const filterData = [
  {
    category: "IDEAL FOR",
    options: [
      { name: "Men", count: 65 },
      { name: "Women", count: 63 },
      { name: "Baby & Kids", count: 59 },
      { name: "Rainy Season", count: 1 },
      { name: "Casual", count: 3 },
    ],
  },
  {
    category: "fabric",
    options: [
      { name: "Wedding", count: 1 },
      { name: "French Knot", count: 2 },
      { name: "Party", count: 10 },
      { name: "Zardosi", count: 2 },
    ],
  },
  {
    category: "segment",
    options: [
      { name: "Regular", count: 2 },
      { name: "Fancy", count: 1 },
      { name: "Muslin", count: 1 },
      { name: "Embroidery", count: 1 },
      { name: "Satin Blend", count: 1 },
    ],
  },
  {
    category: "suitable for",
    options: [
      { name: "Satin", count: 1 },
      { name: "Silver", count: 4 },
      { name: "Tericoat", count: 1 },
      { name: "Ethnic", count: 2 },
    ],
  },
  {
    category: "raw materials",
    options: [
      { name: "Linen", count: 5 },
      { name: "Contemporary", count: 11 },
      { name: "Formal Wear", count: 1 },
      { name: "Raw Silk", count: 2 },
      { name: "Western Wear", count: 1 },
      { name: "Cotton", count: 13 },
      { name: "Casual Wear", count: 7 },
      { name: "Wool", count: 2 },
      { name: "Silk", count: 2 },
      { name: "Cotton Silk", count: 3 },
      { name: "Leather", count: 2 },
      { name: "Windowpane", count: 2 },
      { name: "Pinstripes", count: 1 },
      { name: "Cellulosic Fibers", count: 4 },
      { name: "Solid", count: 2 },
      { name: "Chalk Stripes", count: 2 },
      { name: "Slim Fit", count: 1 },
      { name: "Tartan", count: 1 },
    ],
  },
  {
    category: "jacket material",
    options: [
      { name: "Velvet", count: 5 },
      { name: "Cotton", count: 7 },
      { name: "Leather", count: 13 },
    ],
  },
  {
    category: "sleeve length",
    options: [
      { name: "Half Sleeve", count: 2 },
      { name: "Cap Sleeve", count: 10 },
    ],
  },
  {
    category: "sleeve",
    options: [
      { name: "Roll-Up Sleeve", count: 1 },
      { name: "Regular Sleeves", count: 1 },
      { name: "Long Sleeve", count: 1 },
      { name: "Full Sleeve", count: 5 },
    ],
  },
];

const FilterPanel = () => {
  const [selectedFilters, setSelectedFilters] = useState({});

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
      {filterData.map((filter) => (
        <div key={filter.category} style={{ marginBottom: "20px" }}>
          <h4>{filter.category}</h4>
          <button onClick={() => selectAll(filter.category)} style={{ marginRight: "5px" }}>All</button>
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
  );
};

export default FilterPanel;
