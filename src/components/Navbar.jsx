import { useState } from "react";
import logo from "../assets/logo.png";

function Navbar () {
    return (
        <div className = "navbar">
            <img src ={logo} alt="company logo"/>

            <h1>Skyline Rentals</h1>

        </div>
    )
}

export default Navbar;