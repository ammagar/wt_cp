import React, { useState } from "react";
import "./Header.css";
import logo from "../assets/logo.png";

function Header() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      
      <div className="logo-container">
        <img src={logo} alt="Aadira Clinic" className="logo"/>
      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <a href="/">Home</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact Us</a>
      </nav>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

    </header>
  );
}

export default Header;