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
    name: "Blue dragon cute for kids",
    description: "A stunning dress adorned with delicate pressed flowers.",
    price: "$80",
    image: "https://www.shutterstock.com/image-photo/dragon-plushie-doll-isolated-on-600nw-625614149.jpg", // Replace with real image URL
    inStock: true,
  },
  {
    id: 2,
    name: "Dragon buddy",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://thumbs.dreamstime.com/b/cute-plush-dragon-toy-sits-rug-front-colorful-building-blocks-soft-green-yellow-focal-point-backdrop-406527635.jpg",
  },
  {
    id: 3,
    name: "Dragon cute for kids",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$80",
    image: "https://www.shutterstock.com/image-photo/dragon-plushie-doll-isolated-on-600nw-1015874845.jpg",
    inStock: true,
  },
  {
    id: 4,
    name: "Hello Kitty",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://www.giftify.in/cdn/shop/files/PhotofromGiftify_5.jpg?v=1691597889",
    inStock: true,
  },
  {
    id: 5,
    name: "White Soft Cute Kitty Doll",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$150",
    image: "https://bearhugs.in/cdn/shop/files/buy-cute-plush-electric-cuddle-cat-and-dog-toy-at-bear-hugs-91113.webp?v=1758856482",
    inStock: true,
  },
  {
    id: 6,
    name: "Soft Meow",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/29874053/2024/6/1/c8980f44-bd5a-476a-912b-e2296ca340171717218387053ActivityToysandGames1.jpg",
    inStock: true,
  },
  {
    id: 7,
    name: "Puma bag",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$300",
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_300,h_300/global/092691/01/fnd/IND/fmt/png/PUMA-Expedition-Everyday-Backpack-II",
    inStock: true,
  },
  {
    id: 8,
    name: "Lather Comfort Bag",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$300",
    image: "https://images.meesho.com/images/products/478140961/sbhgm_512.webp?width=256",
    inStock: true,
  },
  {
    id: 9,
    name: "Half Moon lappy bag",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$300",
    image: "https://m.media-amazon.com/images/I/81PtF30TLUL.jpg",
  },
  {
    id: 10,
    name: "Blue dragon cute for kids",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$80",
    image: "https://www.shutterstock.com/image-photo/dragon-plushie-doll-isolated-on-600nw-625614149.jpg",
    inStock: true,
  },
  {
    id: 11,
    name: "Hello Kitty",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://www.giftify.in/cdn/shop/files/PhotofromGiftify_5.jpg?v=1691597889",
    inStock: true,
  },
  {
    id: 12,
    name: "Lather Comfort Bag",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$300",
    image: "https://images.meesho.com/images/products/478140961/sbhgm_512.webp?width=256",
    inStock: true,
  },
  {
    id: 13,
    name: "Dragon buddy",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://thumbs.dreamstime.com/b/cute-plush-dragon-toy-sits-rug-front-colorful-building-blocks-soft-green-yellow-focal-point-backdrop-406527635.jpg",
    inStock: true,
  },
  {
    id: 14,
    name: "Soft Meow",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$80",
    image: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/29874053/2024/6/1/c8980f44-bd5a-476a-912b-e2296ca340171717218387053ActivityToysandGames1.jpg",
    inStock: true,
  },
  {
    id: 15,
    name: "Hello Kitty",
    description: "Another color or style variant of the Milkyway Dress.",
    price: "$100",
    image: "https://www.giftify.in/cdn/shop/files/PhotofromGiftify_5.jpg?v=1691597889",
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
