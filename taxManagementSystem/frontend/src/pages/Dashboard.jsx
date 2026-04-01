import { Routes, Route } from 'react-router-dom';
import UserNavbar from '../components/UserNavbar';

import ManageAccounts from './ManageAccounts';
import FileReturn from './FileReturn';
import UserViewReturns from './UserViewReturns';
import ViewPayments from './ViewPayments';
import MakePayment from './MakePayment';

export default function Dashboard() {
  const dashboardContainerStyle = {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f7f6',
    color: '#333',
    margin: 0,
    minHeight: '100vh',
    boxSizing: 'border-box'
  };

  return (
    <div style={dashboardContainerStyle}>
      <UserNavbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
        <Routes>
          <Route path="accounts" element={<ManageAccounts />} />
          <Route path="file-return" element={<FileReturn />} />
          <Route path="view-returns" element={<UserViewReturns />} />
          <Route path="view-payments" element={<ViewPayments />} />
          <Route path="make-payment/:returnId" element={<MakePayment />} />

          <Route index element={<ManageAccounts />} />
        </Routes>
      </div>
    </div>
  );
}