import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products }) {
  return (
    <section className="product-list">
      {products.map((product, index) => (
        <ProductCard key={index} product={product} />
      ))}
    </section>
  );
}
