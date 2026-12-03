import { useState } from "react";
import AboutUs from "./components/AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import "./App.css";

export default function App() {
  const [showProductList, setShowProductList] = useState(false);

  if (showProductList) {
    return <ProductList onHomeClick={() => setShowProductList(false)} />;
  }

  return (
    <>
      {/* Paradise Nursery landing page */}
      <section className="landing-page">
        <div className="landing-content">
          <h1>Welcome to Paradise Nursery</h1>
          <p>
            Where green meets serenity. Bring home houseplants that make every
            room feel alive.
          </p>
          <button
            className="get-started-button"
            onClick={() => setShowProductList(true)}
          >
            Get Started
          </button>
        </div>
      </section>

      <main>
        <AboutUs />
      </main>

      <footer className="site-footer">
        © {new Date().getFullYear()} Paradise Nursery. All rights reserved.
      </footer>
    </>
  );
}
