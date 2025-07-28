import React from "react";
import TopBar from "./TopBar";
import Heading from "./Heading";
import SideBar from "./SideBar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import '../css/layout.css'


const Layout = () => {
      return (
            <div className="layout">
                  <TopBar />
                  <Heading />
                  <div className="main-content">
                        <SideBar />
                        <div className="table-container">
                              <Outlet />
                        </div>
                  </div>
                  <Footer />
            </div>
      );
}

export default Layout;