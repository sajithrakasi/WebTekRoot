
import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";
import Enquiry from "./components/Enquiry";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function App() {
  const [adminToken, setAdminToken] = useState(null);
  const location = useLocation();
const [showTopButton, setShowTopButton] = useState(false);
useEffect(() => {
  const handleScroll = () => {
    setShowTopButton(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
useEffect(() => {
  const sectionName =
    location.pathname === "/" ? "home" : location.pathname.slice(1);

  const timer = setTimeout(() => {
    const section = document.getElementById(sectionName);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, 300);

  return () => clearTimeout(timer);
}, [location.pathname]);

  const isAdminPage = location.pathname === "/admin";
const handleSectionClick = (path) => {
  const sectionName = path === "/" ? "home" : path.slice(1);

  if (location.pathname === path) {
    document.getElementById(sectionName)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};
  return (
    <>
      <Navbar />

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">DIGITAL SOLUTIONS FOR MODERN BUSINESS</span>

          <h1>
            We Build Digital
            <span> Experiences.</span>
          </h1>

          <p>
            We create modern websites and powerful software
            solutions that help businesses grow online.
          </p>

          <div className="hero-buttons">
           <div className="hero-buttons">
  <Link
    to="/contact"
    className="primary-btn"
    onClick={() => handleSectionClick("/contact")}
  >
    Start Your Project →
  </Link>

  <Link
    to="/portfolio"
    className="secondary-btn"
    onClick={() => handleSectionClick("/portfolio")}
  >
    Explore Our Work
  </Link>
</div>
          </div>
        </div>

        <div className="hero-card">
          <div className="code-icon">{"</>"}</div>
          <h2>Creative Development</h2>
          <p>Design. Develop. Deliver.</p>
          <div className="tech-tags">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
          </div>
        </div>
      </section>

      <section className="services section" id="services">
        <span className="tag">WHAT WE DO</span>
        <h2>Our Services</h2>
        <p className="section-desc">
          Everything your business needs to grow digitally.
        </p>

        <div className="card-grid">
          <div className="service-card">
            <div className="service-icon">🌐</div>
            <h3>Website Development</h3>
            <p>Responsive and professional business websites.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">⚛️</div>
            <h3>React Development</h3>
            <p>Modern and interactive web applications.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">⚙️</div>
            <h3>Backend Development</h3>
            <p>Powerful APIs, databases and business systems.</p>
          </div>
        </div>
      </section>

      <section className="portfolio section" id="portfolio">
        <span className="tag">OUR WORK</span>
        <h2>Featured Projects</h2>

        <div className="card-grid">
          <div className="project-card">
            <div className="project-image">🍽️</div>
            <h3>Restaurant Website</h3>
            <p>Business website with menu and contact features.</p>
          </div>

          <div className="project-card">
            <div className="project-image">📅</div>
            <h3>Appointment System</h3>
            <p>Online booking and management application.</p>
          </div>

          <div className="project-card">
            <div className="project-image">🛒</div>
            <h3>E-commerce Website</h3>
            <p>Online shopping experience and product management.</p>
          </div>
        </div>
        <p className="demo-note">
          Demo concepts — replace these with completed projects before
          presenting them as client work.
        </p>
      </section>

      <section className="pricing section" id="pricing">
        <span className="tag">SIMPLE PRICING</span>
        <h2>Our Packages</h2>

        <div className="card-grid">
          <div className="price-card">
            <h3>Starter</h3>
            <h2>₹2,500</h2>
            <p>Basic business website</p>
            <p>Up to 3 pages</p>
            <p>Responsive design</p>
            <Link to="/contact">Get a Quote →</Link>
          </div>

          <div className="price-card featured">
            <span className="popular">POPULAR</span>
            <h3>Professional</h3>
            <h2>₹4,000</h2>
            <p>Business website</p>
            <p>Up to 5 pages</p>
            <p>WhatsApp integration</p>
            <Link to="/contact">Get a Quote →</Link>
          </div>

          <div className="price-card">
            <h3>Custom Software</h3>
            <h2>₹7,500+</h2>
            <p>Custom web application</p>
            <p>Database integration</p>
            <p>Admin dashboard</p>
            <Link to="/contact">Get a Quote →</Link>
          </div>
        </div>
        <p className="demo-note">
          Indicative starting prices. Final quotation depends on requirements.
          Domain, hosting and third-party charges are separate.
        </p>
      </section>

      {/* <section className="contact section" id="contact">
        <span className="tag">LET'S WORK TOGETHER</span>
        <h2>Have a Project in Mind?</h2>
        <p>Let's discuss how we can help grow your business.</p>

        <a
          href="https://wa.me/91YOURNUMBER"
          target="_blank"
          rel="noreferrer"
          className="primary-btn"
        >
          Contact Us on WhatsApp →
        </a>
      </section> */}

      <Enquiry />

{showTopButton && (
  <button
    className="back-to-top"
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
    aria-label="Back to top"
    title="Back to top"
  >
    ↑
  </button>
)}

<Footer />
    </>
  );
}

export default App;
