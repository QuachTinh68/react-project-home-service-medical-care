import Account from 'component/Account';
import Login from 'component/Login';
import Services from 'component/Services';
import ServicesCategory from 'component/ServicesCategory';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './component/Layout';
function App() {
      return (
        <Routes>
          <Route path="/Login" element={<Login />} /> 
          <Route path="/" element={<Layout />}>
            {/* <Route index element={<div>Trang chính</div>} /> */}
            <Route path="Account" element={<Account />} />
            <Route path="Services" element={<Services/>} />
            <Route path="ServicesCategory" element={<ServicesCategory/>} />
            </Route>
        </Routes>
      );
}

export default App;
