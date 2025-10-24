import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">BMW</div>
      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#models">Models</a>
        <a href="#process">Process</a>
        <a href="#collection">Cars</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
