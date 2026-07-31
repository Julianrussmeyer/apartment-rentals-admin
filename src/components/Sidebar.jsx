import { useState } from "react";

function Sidebar () {
    return (
        <div className = "sidebar">
            <div className="menu-item">Home</div>
            <div className="menu-item">Apartments</div>
            <div className="menu-item">Wishlist</div>
            <div className="menu-item">Bookings</div>   
            <div className="menu-item">Settings</div>         

        </div>
    )
}

export default Sidebar;