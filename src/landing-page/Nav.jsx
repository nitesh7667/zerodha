import React from "react";
import "../style/NavBar.css";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div className="main">
      <Link to="/Home">
        <div className="logo">
          <img src="logo.jpg" alt="logo" />
        </div>
      </Link>
      <div className="nav">
        <Link to="/About">About</Link>
        <Link to="/Product">product</Link>
        <Link to="/Pricing">pricing</Link>
        <Link to="/Support">support</Link>
        <Link to="/SignUp">SignUp</Link>
      </div>
    </div>
  );
}
