import { Link } from 'react-router-dom';

export default function GuestNavbar() {
  const navStyle = {
    display: 'flex',
    gap: '20px',
    padding: '10px 20px',
    backgroundColor: '#333',
    color: 'white',
    alignItems: 'center'
  };
  const linkStyle = { color: 'white', textDecoration: 'none', padding: '5px 10px' };
  const brandStyle = { ...linkStyle, fontSize: '1.2rem', fontWeight: 'bold' };

  return (
    <nav style={navStyle}>
      <Link to="/" style={brandStyle}>
        Tax Management System
      </Link>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
        <Link to="/login" style={linkStyle}>
          User Login
        </Link>
        <Link to="/register" style={linkStyle}>
          Register
        </Link>
        <Link to="/admin" style={linkStyle}>
          Admin Login
        </Link>
      </div>
    </nav>
  );
}