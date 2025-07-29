import Account from 'component/Account';
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './component/Layout';
import Dashboard from './features/dashboard/Dashboard';
function App() {
      return (
            <Routes>
                  <Route path="/" element={<Layout />}>
                        <Route  path="Admin" element={<Dashboard />} />
                        <Route path="Account" element={<Account />} />
                  </Route>
            </Routes>
      );
}

export default App;
