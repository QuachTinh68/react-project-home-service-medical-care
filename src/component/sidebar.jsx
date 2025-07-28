import React from "react";
import logo from '../assets/Logo_brand.png';
import '../css/sidebar.css';
import { Link } from "react-router-dom";
import { NavLink } from 'react-router-dom';


function SideBar() {
      return (
            <div className="sidebar">
                  <div className="sidebar-logo">
                        <img src={logo} alt="Logo" />
                        <span>ADMIN</span>
                  </div>
                  <ul>
                        <NavLink to="/Admin" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Tổng quan</li>
                        </NavLink>
                        <NavLink to="/Account" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Quản lý tài khoản</li>
                        </NavLink>
                        <NavLink to="/Service" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Quản lý dịch vụ</li>
                        </NavLink>
                        <NavLink to="/Categorize" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Quản lý phân loại</li>
                        </NavLink>
                        <NavLink to="/MedicalRecord" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Hồ sơ bệnh án</li>
                        </NavLink>
                        <NavLink to="/Bill" className={({ isActive }) => (isActive ? 'active' : '')}>
                              <li>Quản lý hóa đơn</li>
                        </NavLink>
                  </ul>
            </div>
      );
}

export default SideBar;