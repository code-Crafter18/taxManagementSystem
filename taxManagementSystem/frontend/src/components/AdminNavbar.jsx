import { Link, useNavigate } from 'react-router-dom';

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('admin');
    navigate('/admin');
  };

  const navStyle = {
    display: 'flex',
    gap: '20px',
    padding: '10px 20px',
    backgroundColor: '#b30000',
    color: 'white',
    alignItems: 'center'
  };
  const linkStyle = { color: 'white', textDecoration: 'none', padding: '5px 10px' };
  const brandStyle = { ...linkStyle, fontSize: '1.2rem', fontWeight: 'bold', marginRight: '20px' };
  const logoutStyle = { ...linkStyle, marginLeft: 'auto', cursor: 'pointer', background: '#555', borderRadius: '5px' };

  return (
    <nav style={navStyle}>
      <div style={brandStyle}>Admin Dashboard</div>

      <Link to="/admin-dashboard/view-returns" style={linkStyle}>
        View All Returns
      </Link>

      <div onClick={handleLogout} style={logoutStyle}>
        Logout
      </div>
    </nav>
  );
}