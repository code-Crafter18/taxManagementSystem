import { Routes, Route } from 'react-router-dom';
import AdminNavbar from '../components/AdminNavbar';
import AdminViewReturns from './AdminViewReturns';

export default function AdminDashboard() {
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
      <AdminNavbar />
      <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
        <Routes>
          <Route path="view-returns" element={<AdminViewReturns />} />
          <Route index element={<AdminViewReturns />} /> 
        </Routes>
      </div>
    </div>
  );
}