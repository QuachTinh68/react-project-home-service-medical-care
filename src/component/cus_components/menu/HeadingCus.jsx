import React, { useState, useRef, useEffect } from "react";
import '../../../css/heading.css';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import logo from '../../../assets/Logo_brand.png';
import { NavLink } from "react-router-dom";

function HeadingCus() {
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

    const handleLogout = (e) => {
        e.preventDefault();
        const confirmed = window.confirm("Bạn có chắc chắn muốn đăng xuất không?");
        if (confirmed) {
            localStorage.removeItem("user");
            navigate("/Login");
        }
    };

    return (
        <div className="heading-ngang">
            <div className="logo">
                <img src={logo} alt="Logo" />
                <p>Home-Based Medical</p>
            </div>
            <div className="menu-option-cus">
                <ul>
                    <NavLink to="/LandingPage" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <li>Trang Chủ</li>
                    </NavLink>
                    <NavLink to="/ServicesFull" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <li>Dịch Vụ</li>
                    </NavLink>
                    <NavLink to="/ViewStaff" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <li>Bác Sĩ</li>
                    </NavLink>
                    <NavLink to="/SupportRequest" className={({ isActive }) => (isActive ? 'active' : '')}>
                        <li>Hỗ Trợ</li>
                    </NavLink>
                </ul>
            </div>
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
                            <li><Link to="/MedicalRecord">Hồ sơ bệnh án</Link></li>
                            <li><Link to="/Invoices">Hóa đơn của tôi</Link></li>
                            <li><Link to="/HistoryServices">Lịch sử dịch vụ</Link></li>
                            <li><Link to="/ChangePass">Đổi Mật Khẩu</Link></li>
                            <li id="logoutBtn" onClick={handleLogout}>Đăng Xuất</li>
                        </ul>
                    </div>
                )}
            </div>
        </div >
    );
}

export default HeadingCus;