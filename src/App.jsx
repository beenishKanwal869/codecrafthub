import AboutUs from "./components/AboutUs.jsx";
import LandingPage from "./components/LandingPage.jsx";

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
        <LandingPage />
        <AboutUs />
      </main>
      <footer className="site-footer">
        © {new Date().getFullYear()} CodeCraftHub. All rights reserved.
      </footer>
    </>
  );
}
