import AboutUs from "./components/AboutUs.jsx";

export default function App() {
  return (
    <>
      <header className="site-header">
        <span className="logo">CodeCraftHub</span>
        <nav>
          <a href="#about">About Us</a>
        </nav>
      </header>
      <main>
        <AboutUs />
      </main>
      <footer className="site-footer">
        © {new Date().getFullYear()} CodeCraftHub. All rights reserved.
      </footer>
    </>
  );
}
