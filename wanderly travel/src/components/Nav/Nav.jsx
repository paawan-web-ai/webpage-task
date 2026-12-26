import React, { useState } from "react";
import "../Nav/Nav.scss";
const Nav = () => {
  const [ham, setham] = useState(false);
  return (
    <nav>
      <h1>WANDERLY</h1>
      <div className={`nav-menu ${ham ? "active" : ""}`}>
        <a href="">Home</a>
        <a href="">Destinations</a>
        <a href="">Tours</a>
        <a href="">Flights</a>
        <a href="">Hotels</a>
        <a href="">Blog</a>
        <a href="">About Us</a>
      </div>
      <div className={`nav-contact ${ham ? "active" : ""}`}>
        <div className="phone">
          <div className="mobile-logo">
            <i className="ri-phone-fill"></i>
          </div>
          <div className="call-para">
            <p>Need Help?</p>
            <p>+1234566778</p>
          </div>
        </div>
        <div className="login">
          <div className="login-logo">
            <i className="ri-user-line"></i>
          </div>
        </div>
      </div>

      {/* Hamburger Icon */}
      <button
        className="hamburger"
        type="button"
        aria-label={ham ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={ham}
        onClick={() => setham(!ham)}
      >
        <i className={ham ? "ri-close-line" : "ri-menu-line"}></i>
      </button>
    </nav>
  );
};

export default Nav;
