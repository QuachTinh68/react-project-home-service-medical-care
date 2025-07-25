import React from "react";
import TopBar from "./topbar";
import HeadingNgang from "./heading";
import SideBar from "./sidebar";
import Footer from "./footer";
import { Outlet } from "react-router-dom";
import '../css/layout.css'


const Layout = () => {
      return (
            <div className="layout">
                  <TopBar />
                  <HeadingNgang />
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