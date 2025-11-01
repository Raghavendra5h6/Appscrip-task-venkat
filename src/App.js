import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [products] = useState([
    {
    id: 1,
    name: "PPXOC Milkyway Dress in Pressed Flowers",
    description: "A stunning dress adorned with delicate pressed flowers.",
    price: "$120",
    image: "https://via.placeholder.com/200", // Replace with real image URL
  },
  {
    id: 2,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 3,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 4,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 5,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 6,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 7,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 8,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 9,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 10,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 11,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 12,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  {
    id: 13,
    name: "PPXOC Milkyway Dress - Variant 2",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$125",
    image: "https://via.placeholder.com/200",
  },
  ]);

  return (
    <div className="App">
      <Header />
      <Hero />
      <div className="main-content">
        <Filters />
        <ProductList products={products} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
