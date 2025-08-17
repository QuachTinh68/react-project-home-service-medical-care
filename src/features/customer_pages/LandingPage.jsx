import React from "react";
import Banner from "component/cus_components/banner";
import ServiceView from "component/cus_components/ServiceView";
import StaffLanding from "component/cus_components/StaffLanding";
import AboutKite from "component/cus_components/AboutKite";

const LandingPage = () => {
    return (
        <div>
            <Banner />
            <ServiceView />
            <StaffLanding />
            <AboutKite />
        </div>
    );
}


export default LandingPage;