import React, { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaFacebookF, FaTwitter, FaGooglePlusG, FaInstagram } from "react-icons/fa";
import logo from "../../../assets/Logo_brand.png";
import "./menu.css";

const menuItems = [
    { label: "Home" },
    { label: "Doctors", subMenu: ["Doctors Grid", "Doctors List", "Doctor Details"] },
    {
        label: "Pages",
        subMenu: [
            "About Us",
            {
                label: "Clinic",
                subMenu: ["Clinic Grid", "Clinic List", "Clinic Details"],
            },
            "Pricing",
            "Appointment",
            "FAQ's",
            "404",
        ],
    },
    { label: "Services" },
    {
        label: "Blog",
        subMenu: ["Blog Grid", "Blog Standard", "Blog Details"],
    },
    { label: "Contact" },
];

function renderSubMenu(subMenu) {
    if (!subMenu) return null;
    return (
        <ul className="menu__dropdown">
            {subMenu.map((item, idx) =>
                typeof item === "string" ? (
                    <li key={idx} className="menu__dropdown-item">
                        <a href="#" className="menu__dropdown-link">{item}</a>
                    </li>
                ) : (
                    <li key={idx} className="menu__dropdown-item has-dropdown">
                        <a href="#" className="menu__dropdown-link">{item.label}</a>
                        {renderSubMenu(item.subMenu)}
                    </li>
                )
            )}
        </ul>
    );
}

const Menu = () => {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <nav className="menu">
            <div className="menu__container">
                <div className="menu__brand">
                    <a href="#" className="menu__logo">
                        <img src={logo} alt="KTEAM Logo" className="menu__logo-img" />
                    </a>
                </div>
                <ul className="menu__list">
                    {menuItems.map((item, idx) => (
                        <li
                            key={idx}
                            className={item.subMenu ? "menu__item has-dropdown" : "menu__item"}
                            onMouseEnter={() => setOpenIndex(idx)}
                            onMouseLeave={() => setOpenIndex(null)}
                        >
                            <a href="#" className="menu__link">{item.label}</a>
                            {item.subMenu && openIndex === idx && renderSubMenu(item.subMenu)}
                        </li>
                    ))}
                    <li className="menu__item menu__item--cta">
                        <button className="menu__appointment-btn">Make Appointment</button>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Menu;