import React from "react";
import TopBar from "../TopBar";
import HeadingMS from "./HeadingMS";
import SideBarMS from "./SideBarMS";
import Footer from "../Footer";
import { Outlet } from "react-router-dom";
import '../../css/layout.css'


const MSLayout = () => {
    return (
        <div className="layout">
            <TopBar />
            <HeadingMS />
            <div className="main-content">
                <SideBarMS />
                <div className="table-container">
                    <Outlet />
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default MSLayout;