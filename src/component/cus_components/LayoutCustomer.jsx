import React from "react";
import TopBar from "component/TopBar";
import HeadingCus from "./menu/HeadingCus";
import FooterCus from "./footer_cus";
import { Outlet } from "react-router-dom";
import '../../css/layout.css'


const LayoutCus = () => {
    return (
        <div className="layout">
            <TopBar />
            <HeadingCus />
            <div className="main-content-cus">
                <div>
                    <Outlet />
                </div>
            </div>
            <FooterCus />
        </div>
    );
}

export default LayoutCus;