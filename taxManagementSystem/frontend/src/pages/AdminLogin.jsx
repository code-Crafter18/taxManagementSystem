import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const pageStyle = {
    padding: '40px',
    textAlign: 'center',
    maxWidth: '350px',
    margin: '40px auto',
    background: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };
  const formStyle = { display: 'grid', gap: '15px' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '1rem', boxSizing: 'border-box', margin: '5px 0' };
  const buttonStyle = { width: '100%', padding: '12px', background: '#f0ad4e', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', boxSizing: 'border-box', margin: '5px 0' };

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    try {
      const res = await API.post('/admin_login', { email, password });
      localStorage.setItem('admin', JSON.stringify(res.data.admin));
      navigate('/admin-dashboard/view-returns');
    } catch (err) {
      alert('Invalid admin credentials');
      console.error("Admin login error:", err);
    }
  };

  return (
    <div style={pageStyle}>
      <h2>Admin Login</h2>
      <div style={formStyle}>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <button onClick={handleLogin} style={buttonStyle}>Login</button>
      </div>
    </div>
  );
}