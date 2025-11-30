import React from "react";
import logoImg from "../../assets/logoImg.jpeg";


function Logo() {
    return (
        <div className="logo-container">
            <img src={logoImg} alt="logo" className="w-1/4" />
        </div>
    );
}

export default Logo;