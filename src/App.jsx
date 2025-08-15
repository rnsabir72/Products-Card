import { useState } from "react";
import "./App.css";

export const ProductCard = (props) => {
  const { name, price, quantity, category, description, image } =
    props.cardData;
  return (
    <div
      className="card-component"
      onMouseOver={(e) =>
        (e.currentTarget.style.transform = "translateY(-5px)")
      }
      onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <img src={image} alt={name} className="card-image" />
      <h2 className="card-title">{name}</h2>
      <p className="card-description">{description}</p>
      <p className="card-price">Price: Rs.{price}</p>
      <p className="card-category">Category: {category}</p>
      <p className="card-stock">In stock: {quantity}</p>
    </div>
  );
};

function App() {
  const products = [
    {
      id: 1,
      name: "Wireless Earbuds",
      price: 3500,
      quantity: 50,
      category: "Electronics",
      description: "Noise-cancelling wireless earbuds with long battery life and touch controls.",
      image: "/1.webp",
    },
    {
      id: 2,
      name: "Wireless Headphone",
      price: 4999,
      quantity: 30,
      category: "Electronics",
      description:"SonicWave Pro Wireless Headphones deliver rich, immersive sound with active noise cancellation and up to 30 hours of battery life.",
      image: "/2.jpeg",
    },
    {
      id: 3,
      name: "Gaming Laptop",
      price: 89999,
      quantity: 15,
      category: "Computers",
      description: "High-performance gaming laptop with RTX GPU, 16GB RAM, and 1TB SSD.",
      image: "/3.jpg",
    },
    {
      id: 4,
      name: "Playstation 5",
      price: 129999,
      quantity: 40,
      category: "Gaming Console",
      description: "The PlayStation 5 is Sony’s next-gen gaming console, offering ultra-fast loading, stunning 4K visuals, and immersive 3D audio.",
      image: "/4.jpg",
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      price: 2499,
      quantity: 50,
      category: "Audio",
      description: "Portable waterproof Bluetooth speaker with deep bass and 12-hour playback.",
      image: "/5.jpeg",
    },
    {
      id: 6,
      name: "Earphone",
      price: 899,
      quantity: 200,
      category: "Cellphone Accessories",
      description: "These earphones deliver crisp highs, deep bass, and clear mids for an immersive listening experience.",
      image: "/6.jpeg",
    },
    {
      id: 7,
      name: "Data Cables",
      price: 200,
      quantity: 380,
      category: "Cellphone Accessories",
      description: "High-quality data cable for fast charging and seamless data transfer — built to last and keep you connected.",
      image: "/7.jpeg",
    },
    {
      id: 8,
      name: "Wireless Charger",
      price: 1899,
      quantity: 120,
      category: "Accessories",
      description: "Fast wireless charging pad compatible with all Qi-enabled phones.",
      image: "/8.jpeg",
    },
    {
      id: 9,
      name: "Power Bank",
      price: 2199,
      quantity: 90,
      category: "Accessories",
      description: "Reliable and fast-charging power bank to keep your devices powered anytime, anywhere.",
      image: "/9.jpeg",
    },
    {
      id: 10,
      name: "Cellphone Stand",
      price: 799,
      quantity: 150,
      category: "Accessories",
      description: "Sturdy and adjustable tripod stand for your cellphone, perfect for stable shots and hands-free use.",
      image: "/10.jpeg",
    },
  ];

  return (
    <div className="app-container">
      {/* <Welcome name="Rehan Sabir" intro="I am a React developer passionate about building user interfaces." /> */}

      <h1 className="main-title">Product List By Rehan Sabir</h1>
      <div className="products-grid">
        {products.map((item) => (
          <ProductCard cardData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
}

export default App;


