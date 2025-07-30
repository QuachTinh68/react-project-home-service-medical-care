import Account from 'component/AD_Components/Account';
import Dashboard from 'component/AD_Components/Dashboard';
import Invoices from 'component/AD_Components/Invoices';
import MedicalRecord from 'component/AD_Components/MedicalRecord';
import Services from 'component/AD_Components/Services';
import ServicesCategory from 'component/AD_Components/ServicesCategory';
import ChangePass from 'component/ChangePass';
import ForgotPassword from 'component/ForgotPassword';
import InforAccount from 'component/InforAccount';
import Login from 'component/Login';
import Register from 'component/Register';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import AdminLayout from './component/AD_Components/AdminLayout';
function App() {
      return (
        <Routes>
          <Route path="/Login" element={<Login />} /> 
          <Route path="/Register" element={<Register />} /> 
          <Route path="/ForgotPassword" element={<ForgotPassword />} /> 
          
          <Route path="/" element={<AdminLayout />}>
            <Route path="Account" element={<Account />} />
            <Route path="Services" element={<Services/>} />
            <Route path="ServicesCategory" element={<ServicesCategory />} />
            <Route path="MedicalRecord" element={<MedicalRecord />} />
            <Route path="Invoices" element={<Invoices/>} />
            <Route path="Dashboard" element={<Dashboard />} />
            <Route path="ChangePass" element={<ChangePass />} /> 
            <Route path="InforAccount" element={<InforAccount />} /> 
          </Route>
        </Routes>
      );
}

export default App;
