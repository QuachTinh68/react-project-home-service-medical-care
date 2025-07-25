import React, { useState, useRef, useEffect } from "react";
import '../css/heading.css';
import { useNavigate } from "react-router-dom";
import logo from '../assets/Logo_brand.png';

function HeadingNgang() {
      const navigate = useNavigate();
      const [showDropdown, setShowDropdown] = useState(false);
      const dropdownRef = useRef(null);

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
                  navigate("/dangnhap");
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
                        <p>ADMIN01</p>
                        <button id="choose-option-account" onClick={toggleDropdown}>
                              <i className="fa-solid fa-caret-down"></i>
                        </button>
                        {showDropdown && (
                              <div className="account-dropdown" id="accountDropdown">
                                    <ul>
                                          <li><a href="#">Thông Tin Tài Khoản</a></li>
                                          <li><a href="#">Đổi Mật Khẩu</a></li>
                                          <li id="logoutBtn" onClick={handleLogout}>Đăng Xuất</li>
                                    </ul>
                              </div>
                        )}
                  </div>
            </div>
      );
}

export default HeadingNgang;