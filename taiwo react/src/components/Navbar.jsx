import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
    return(
        <nav className="navbar">
           <Link to="/" className="logo">T&T</Link>
        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
             <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
               <li><Link to="/contact">Contact</Link></li>
        </ul>
        <Link to="/menu" className="order-btn">
        Order Now
        </Link>
        </nav>
    );
}
export default Navbar;