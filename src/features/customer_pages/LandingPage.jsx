import React from "react";
import Topbar from "../../component/cus_components/topbar/Topbar";
import Menu from "../../component/cus_components/menu/Menu.jsx";
import Banner from "../../component/cus_components/banner/Banner.jsx";
import Footer from "../../component/cus_components/footer_cus/Footer_cus.jsx";

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Topbar />
            <Menu />
            <Banner />
            {/* Nội dung trang landing page ở đây */}
            <div className="landing-page__content">
                <h1>Welcome to Medical Service At Home</h1>
                <p>This is the landing page. Add your content here.</p>
            </div>
            <Footer />
        </div>
    );
};

export default LandingPage;