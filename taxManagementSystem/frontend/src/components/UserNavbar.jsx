import { Link, useNavigate } from 'react-router-dom';

export default function UserNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '10px 20px',
    backgroundColor: '#004a99',
    color: 'white',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif'
  };
  const linkStyle = { color: 'white', textDecoration: 'none', padding: '5px 10px', borderRadius: '4px' };
  const brandStyle = { ...linkStyle, fontSize: '1.2rem', fontWeight: 'bold', marginRight: '20px' };
  const logoutStyle = { ...linkStyle, marginLeft: 'auto', cursor: 'pointer', background: '#d9534f' };

  return (
    <nav style={navStyle}>
      <div style={brandStyle}>User Dashboard</div>
      
      <Link to="/dashboard/accounts" style={linkStyle}>
        My Accounts
      </Link>
      <Link to="/dashboard/file-return" style={linkStyle}>
        File Return
      </Link>
      <Link to="/dashboard/view-returns" style={linkStyle}>
        View Returns
      </Link>
      <Link to="/dashboard/view-payments" style={linkStyle}>
        Payment History
      </Link>

      <div onClick={handleLogout} style={logoutStyle}>
        Logout
      </div>
    </nav>
  );
}