import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice.jsx";
import CartItem from "./CartItem.jsx";
import plantImage from "./plantImage.js";
import "./ProductList.css";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", image: plantImage("#2e7d4f"), description: "Produces oxygen at night and removes harmful toxins from the air.", cost: 15 },
      { name: "Spider Plant", image: plantImage("#5aa85f"), description: "Filters formaldehyde and xylene from the air.", cost: 12 },
      { name: "Peace Lily", image: plantImage("#1f6f4a"), description: "Removes mold spores and purifies the air.", cost: 18 },
      { name: "Boston Fern", image: plantImage("#3c9d5d"), description: "Adds humidity to the air and removes toxins.", cost: 20 },
      { name: "Rubber Plant", image: plantImage("#256d3b"), description: "Easy to care for and removes airborne chemicals.", cost: 17 },
      { name: "Aloe Vera", image: plantImage("#6bbf7a"), description: "Purifies the air and its gel soothes skin.", cost: 14 },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      { name: "Lavender", image: plantImage("#7b6fb5", "#8d5a3b"), description: "Calming scent used in relaxation and aromatherapy.", cost: 20 },
      { name: "Jasmine", image: plantImage("#4fa36c", "#a35a2a"), description: "Sweet fragrance that fills the room, great for evenings.", cost: 18 },
      { name: "Rosemary", image: plantImage("#3f8f5a", "#a35a2a"), description: "Fragrant herb used in cooking and for improving focus.", cost: 15 },
      { name: "Mint", image: plantImage("#58b368", "#8d5a3b"), description: "Refreshing aroma, perfect for tea and cooking.", cost: 8 },
      { name: "Lemon Balm", image: plantImage("#8cc152", "#8d5a3b"), description: "Lemon-scented leaves that help reduce stress.", cost: 14 },
      { name: "Gardenia", image: plantImage("#2f7d4a", "#a35a2a"), description: "Large white flowers with a rich, sweet perfume.", cost: 22 },
    ],
  },
  {
    category: "Medicinal Plants",
    plants: [
      { name: "Echinacea", image: plantImage("#9a5fa0", "#7a4a2b"), description: "Traditionally used to support the immune system.", cost: 16 },
      { name: "Chamomile", image: plantImage("#9bc65a", "#7a4a2b"), description: "Flowers used for calming tea and better sleep.", cost: 12 },
      { name: "Calendula", image: plantImage("#e0922f", "#7a4a2b"), description: "Bright flowers used in soothing skin remedies.", cost: 14 },
      { name: "Tulsi (Holy Basil)", image: plantImage("#3d9a58", "#7a4a2b"), description: "Used in herbal teas to support wellness.", cost: 10 },
      { name: "Peppermint", image: plantImage("#4caf74", "#7a4a2b"), description: "Eases digestion and clears the airways.", cost: 9 },
      { name: "Ashwagandha", image: plantImage("#5d8f3e", "#7a4a2b"), description: "Adaptogenic herb traditionally used to manage stress.", cost: 20 },
    ],
  },
];

export default function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Which plants are already in the cart, derived from Redux so it never gets out of sync
  const addedToCart = Object.fromEntries(cartItems.map((item) => [item.name, true]));

  // Total number of plants in the cart (shown on the cart icon)
  const calculateTotalQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalQuantity = calculateTotalQuantity();

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = () => {
    onHomeClick();
  };

  const handlePlantsClick = () => {
    setShowCart(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  return (
    <div>
      <nav className="navbar">
        <button type="button" className="brand" onClick={handleHomeClick}>
          <span className="brand-name">Paradise Nursery</span>
          <span className="brand-sub">Where Green Meets Serenity</span>
        </button>
        <div className="nav-links">
          <button type="button" className="nav-btn" onClick={handleHomeClick}>
            Home
          </button>
          <button type="button" className="nav-btn" onClick={handlePlantsClick}>
            Plants
          </button>
          <button
            type="button"
            className="nav-btn cart-link"
            onClick={handleCartClick}
            aria-label={`Shopping cart, ${totalQuantity} items`}
          >
            <svg viewBox="0 0 256 256" width="40" height="40" aria-hidden="true">
              <circle cx="80" cy="216" r="12" fill="#faf9f9"></circle>
              <circle cx="184" cy="216" r="12" fill="#faf9f9"></circle>
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="#faf9f9"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="14"
              ></path>
            </svg>
            <span className="cart_quantity_count">{totalQuantity}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((section) => (
            <section key={section.category}>
              <h1 className="category-title">{section.category}</h1>
              <div className="product-list">
                {section.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <h3 className="product-title">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className="product-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}
