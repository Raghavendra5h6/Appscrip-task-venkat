import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div
      className="product-card"
      style={{
        border: '1px solid #ddd',
        padding: '15px',
        borderRadius: '10px',
        textAlign: 'center',
        width: '450px',
        backgroundColor: product.inStock ? '#fff' : '#f8d7da', // red-ish background if out of stock
        color: product.inStock ? '#000' : '#721c24', // dark red text for out of stock
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
      }}
    >
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          height="170px"
          width="180px"
          style={{ borderRadius: '5px' }}
        />
      </div>
      <h4>{product.name}</h4>

      {/* Show out of stock or pricing message */}
      <p>
        {product.inStock
          ? 'Sign in or Create an account to see pricing'
          : 'Out of Stock'}
      </p>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '5px',
          gap: '15px',
        }}
      >
        <button
          disabled={!product.inStock}
          style={{
            padding: '5px 10px',
            cursor: product.inStock ? 'pointer' : 'not-allowed',
            backgroundColor: product.inStock ? '#007bff' : '#ccc',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
          }}
        >
          {product.inStock ? 'Click Here' : 'Unavailable'}
        </button>

        <i
          className="bi bi-heart"
          style={{ color: product.inStock ? '#000' : '#721c24', cursor: 'pointer' }}
        ></i>
      </div>
    </div>
  );
}
