import React from "react";
import '../../css/topbar.css'

function TopBar() {
      return (
            <header className="top-bar">
                  <div className="location-email">
                        <i className="fa-solid fa-location-dot"></i> KITE Team Location
                        <span>|</span>
                        <i className="fa-solid fa-envelope"></i> kite@website.com
                  </div>
                  <div className="social-icons">
                        <i className="fa-brands fa-facebook-f"></i>
                        <i className="fa-solid fa-phone"></i>
                        <i className="fa-solid fa-envelope"></i>
                  </div>
            </header>
      );
}
export default TopBar;