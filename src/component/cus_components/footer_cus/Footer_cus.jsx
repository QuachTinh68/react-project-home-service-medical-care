import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaGooglePlusG, FaLinkedinIn, FaPinterestP, FaArrowUp } from "react-icons/fa";
import logo from "../../../assets/Logo_brand.png";
import "./Footer_cus.css";

const FooterCus = () => {
    const [email, setEmail] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();
        // Handle subscription logic here
        console.log("Subscribing with email:", email);
        setEmail("");
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer">
            {/* Top Section - Contact Information */}
            <div className="footer__top">
                <div className="footer__top-container">
                    <div className="footer__logo-section">
                        <img src={logo} alt="Docpoint Logo" className="footer__logo" />
                        <span className="footer__brand-name">KITE TEAM</span>
                    </div>

                    <div className="footer__contact-info">
                        <div className="footer__contact-item">
                            <FaEnvelope className="footer__contact-icon" />
                            <div className="footer__contact-details">
                                <p>Main Email : kite@website.com</p>
                                <p>Inquiries : Info@mail.com</p>
                            </div>
                        </div>

                        <div className="footer__contact-divider"></div>

                        <div className="footer__contact-item">
                            <FaPhone className="footer__contact-icon" />
                            <div className="footer__contact-details">
                                <p>Office Telephone : 0905 123 456</p>
                                <p>Mobile : 0905 123 456</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Sections */}
            <div className="footer__main">
                <div className="footer__main-container">
                    {/* About Us Section */}
                    <div className="footer__section">
                        <h3 className="footer__section-title">About Us</h3>
                        <p className="footer__section-text">
                            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                        </p>
                        <div className="footer__address">
                            <FaMapMarkerAlt className="footer__address-icon" />
                            <span>10 KTEAM Street, Thua Thien Hue, Vietnam</span>
                        </div>
                    </div>

                    {/* Services Section */}
                    <div className="footer__section">
                        <h3 className="footer__section-title">Services</h3>
                        <ul className="footer__links-list">
                            <li><a href="#" className="footer__link">Conditions</a></li>
                            <li><a href="#" className="footer__link">Listing</a></li>
                            <li><a href="#" className="footer__link">How It Works</a></li>
                            <li><a href="#" className="footer__link">What We Offer</a></li>
                            <li><a href="#" className="footer__link">Latest News</a></li>
                            <li><a href="#" className="footer__link">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Useful Links Section */}
                    <div className="footer__section">
                        <h3 className="footer__section-title">Useful Links</h3>
                        <ul className="footer__links-list">
                            <li><a href="#" className="footer__link">Conditions</a></li>
                            <li><a href="#" className="footer__link">Terms of Use</a></li>
                            <li><a href="#" className="footer__link">Our Services</a></li>
                            <li><a href="#" className="footer__link">Join as a Doctor</a></li>
                            <li><a href="#" className="footer__link">New Guests List</a></li>
                            <li><a href="#" className="footer__link">The Team List</a></li>
                        </ul>
                    </div>

                    {/* Subscribe Section */}
                    <div className="footer__section">
                        <h3 className="footer__section-title">Subscribe</h3>
                        <form onSubmit={handleSubscribe} className="footer__subscribe-form">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="footer__subscribe-input"
                                required
                            />
                            <button type="submit" className="footer__subscribe-btn">
                                Subscribe
                            </button>
                        </form>
                        <div className="footer__subscribe-info">
                            <p>Get the latest updates via email.</p>
                            <p>Any time you may unsubscribe</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="footer__bottom">
                <div className="footer__bottom-container">
                    <div className="footer__copyright">
                        KITE TEAM 2025 | All Rights Reserved
                    </div>

                    <div className="footer__social-section">
                        <div className="footer__social-icons">
                            <a href="#" className="footer__social-icon"><FaFacebookF /></a>
                            <a href="#" className="footer__social-icon"><FaTwitter /></a>
                            <a href="#" className="footer__social-icon"><FaGooglePlusG /></a>
                            <a href="#" className="footer__social-icon"><FaLinkedinIn /></a>
                            <a href="#" className="footer__social-icon"><FaPinterestP /></a>
                        </div>

                        <button onClick={scrollToTop} className="footer__scroll-top">
                            <FaArrowUp />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterCus; 