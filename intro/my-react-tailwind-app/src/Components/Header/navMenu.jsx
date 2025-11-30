import React from "react";

function NavMenu() {
    return (
        <nav className="nav-menu">
            <ul className="flex space-x-4 text-shadow-white">
                <li><a href="#home" className="text-white text-4xl">Home</a></li>
                <li><a href="#about" className="text-white text-4xl">About</a></li>
                <li><a href="#services" className="text-white text-4xl">Services</a></li>
                <li><a href="#contact" className="text-white text-4xl">Contact</a></li>
            </ul>

        </nav>
    );
}

export default NavMenu;