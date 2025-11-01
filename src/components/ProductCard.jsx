import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">[Image]</div>
      <h4>{product.name}</h4>
      <p>Sign in or Create an account to see pricing</p>
      <button>Explore this skill</button>
    </div>
  );
}
