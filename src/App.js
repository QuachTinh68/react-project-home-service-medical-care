import Account from 'component/AD_Components/Account';
import Invoices from 'component/AD_Components/Invoices';
import MedicalRecord from 'component/AD_Components/MedicalRecord';
import Services from 'component/AD_Components/Services';
import ServicesCategory from 'component/AD_Components/ServicesCategory';
import Login from 'component/Login';
import Dashboard from 'features/dashboard/Dashboard';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import AdminLayout from './component/AD_Components/AdminLayout';
function App() {
      return (
        <Routes>
          <Route path="/Login" element={<Login />} /> 
          <Route path="/" element={<AdminLayout />}>
            <Route path="Account" index element={<Account />} />
            <Route path="Services" element={<Services/>} />
            <Route path="ServicesCategory" element={<ServicesCategory />} />
            <Route path="MedicalRecord" element={<MedicalRecord />} />
            <Route path="Invoices" element={<Invoices/>} />
            <Route  path="Dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      );
}

export default App;
