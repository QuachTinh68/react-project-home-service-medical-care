import './App.css';
import { Routes, Route } from 'react-router-dom';
import Layout from './component/Layout';
import TaiKhoan from './component/taikhoan';

function App() {
      return (
            <Routes>
                  <Route path="/" element={<Layout />}>
                        {/* <Route index element={<div>Trang chính</div>} /> */}
                        <Route path="taikhoan" element={<TaiKhoan />} />
                  </Route>
            </Routes>
      );
}

export default App;
