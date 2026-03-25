import React from "react";
import navImg from "../../assets/images.jpg";

const Navbar = () => {
  return (
    <nav className="nav-container">
      <div className="nav-left">
        <img src={navImg} alt="Logo" />
        <p>Meal Hub</p>
      </div>
      <div className="nav-right">
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </div>
    </nav>
  );
};

export default Navbar;
