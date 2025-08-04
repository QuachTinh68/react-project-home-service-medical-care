import React from "react";
import { FaMapMarkerAlt, FaEnvelope, FaFacebookF, FaTwitter, FaGooglePlusG, FaInstagram } from "react-icons/fa";
import "./Topbar.css";

const Topbar = () => {
    return (
        <div className="topbar">
            <div className="topbar__container">
                <div className="topbar__left">
                    <span className="topbar__info">
                        <FaMapMarkerAlt className="topbar__icon" />
                        10 KTEAM Street, Thua Thien Hue, Vietnam
                    </span>
                    <span className="topbar__info">
                        <FaEnvelope className="topbar__icon" />
                        kite@website.com
                    </span>
                </div>
                <div className="topbar__right">
                    <a href="#" className="topbar__social">
                        <FaFacebookF />
                    </a>
                    <a href="#" className="topbar__social">
                        <FaTwitter />
                    </a>
                    <a href="#" className="topbar__social">
                        <FaGooglePlusG />
                    </a>
                    <a href="#" className="topbar__social">
                        <FaInstagram />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Topbar; 