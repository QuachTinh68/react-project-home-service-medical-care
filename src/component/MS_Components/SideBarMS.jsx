import React from "react";
import logo from '../../assets/Logo_brand.png';
import '../../css/sidebar.css';
import { NavLink } from 'react-router-dom';


function SideBarMS() {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <img src={logo} alt="Logo" />
                <span>MedicalStaff</span>
            </div>
            <ul>
                <NavLink to="/WorkSchedule" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Lịch làm việc</li>
                </NavLink>
                <NavLink to="/Services" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Quản lý dịch vụ</li>
                </NavLink>
                <NavLink to="/SupportRequest" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Yêu cầu hỗ trợ</li>
                </NavLink>
                <NavLink to="/Feedback" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Phản hồi dịch vụ</li>
                </NavLink>
                <NavLink to="/MedicalRecord" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Hồ sơ bệnh án</li>
                </NavLink>
                <NavLink to="/Invoices" className={({ isActive }) => (isActive ? 'active' : '')}>
                    <li>Hóa đơn dịch vụ</li>
                </NavLink>
            </ul>
        </div>
    );
}

export default SideBarMS;