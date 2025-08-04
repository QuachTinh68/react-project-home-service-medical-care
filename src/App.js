// route admin
import Account from 'component/AD_Components/Account';
import AdminLayout from 'component/AD_Components/AdminLayout';
import Dashboard from 'component/AD_Components/Dashboard';
import Invoices from 'component/AD_Components/Invoices';
import MedicalRecord from 'component/AD_Components/MedicalRecord';
import Services from 'component/AD_Components/Services';
import ServicesCategory from 'component/AD_Components/ServicesCategory';
// route public
import ChangePass from 'component/ChangePass';
import ForgotPassword from 'component/ForgotPassword';
import InforAccount from 'component/InforAccount';
import Login from 'component/Login';
import Register from 'component/Register';
import LandingPage from 'features/customer_pages/LandingPage';
import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import './App.css';


// route mstaff
import MSLayout from 'component/MS_Components/MSLayout';
// import PlanMS from 'component/MS_Components/PlanMS';
import Feedback from 'component/MS_Components/Feedback';

function App() {
  const [role, setRole] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    setRole(user?.role || null);
  }, [location]); 
      return (
        <Routes>
          <Route path="/Login" element={<Login />} /> 
          <Route path="/Register" element={<Register />} /> 
          <Route path="/ForgotPassword" element={<ForgotPassword />} /> 

          {role === "admin" && (
            <Route path="/" element={<AdminLayout />} >
              <Route path="Account" element={<Account />} />
              <Route path="Services" element={<Services />} />
              <Route path="ServicesCategory" element={<ServicesCategory />} />
              <Route path="MedicalRecord" element={<MedicalRecord />} />
              <Route path="Invoices" element={<Invoices />} />
              <Route path="Dashboard" element={<Dashboard />} />
              <Route path="ChangePass" element={<ChangePass />} />
              <Route path="InforAccount" element={<InforAccount />} />
            </Route>
          )}

          {role === "medicalstaff" && (
            <Route path="/" element={<MSLayout />} > 
              <Route path="Feedback" element={<Feedback />} />
              <Route path="Services" element={<Services />} />
              <Route path="MedicalRecord" element={<MedicalRecord />} />
              <Route path="Invoices" element={<Invoices />} />
              <Route path="ChangePass" element={<ChangePass />} />
              <Route path="InforAccount" element={<InforAccount />} />
            </Route>
          )}
          
          {/* Route mặc định cho khách (không phải admin/medicalstaff) - Landing Page */}
          {(!role || (role !== "admin" && role !== "medicalstaff")) && (
            <Route path="/*" element={<LandingPage />} />
          )}
        </Routes>
      );
}

export default App;
