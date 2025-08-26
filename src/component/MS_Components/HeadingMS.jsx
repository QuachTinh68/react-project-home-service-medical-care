import React, { useState, useRef, useEffect } from "react";
import '../../css/heading.css';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import logo from '../../assets/Logo_brand.png';

function HeadingMS() {
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user?.id || "USER";

    const toggleDropdown = (e) => {
        e.stopPropagation();
        setShowDropdown((prev) => !prev);
    };

    // Ẩn dropdown khi click ra ngoài
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowDropdown(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);
    //Đăng xuất
    const handleLogout = (e) => {
        e.preventDefault();
        const confirmed = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
        if (confirmed) {
            navigate("/Login");
        }
    };

    return (
        <div className="heading-ngang">
            <div className="logo">
                <img src={logo} alt="Logo" />
                <p>Home-Based Medical</p>
            </div>
            <button className="notif-btn">
                <i className="fa fa-bell"></i>
            </button>
            <div className="user-option" ref={dropdownRef}>
                <i className="fa-solid fa-user"></i>
                <p>{username}</p>
                <button id="choose-option-account" onClick={toggleDropdown}>
                    <i className="fa-solid fa-caret-down"></i>
                </button>
                {showDropdown && (
                    <div className="account-dropdown" id="accountDropdown">
                        <ul>
                            <li><Link to="/InforAccount">Thông Tin Tài Khoản</Link></li>
                            <li><Link to="/Income">Doanh Thu</Link></li>
                            <li><Link to="/ChangePass">Đổi Mật Khẩu</Link></li>
                            <li id="logoutBtn" onClick={handleLogout}>Đăng Xuất</li>
                        </ul>
                    </div>
                )}
            </div>
        </div >
    );
}

export default HeadingMS;