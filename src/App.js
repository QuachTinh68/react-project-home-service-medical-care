import Account from 'component/Account';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './component/Layout';
function App() {
      return (
            <Routes>
                  <Route path="/" element={<Layout />}>
                        {/* <Route index element={<div>Trang chính</div>} /> */}
                        <Route path="Account" element={<Account />} />
                  </Route>
            </Routes>
      );
}

export default App;
