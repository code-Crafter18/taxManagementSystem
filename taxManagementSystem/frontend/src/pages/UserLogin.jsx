import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Login() {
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
  const buttonStyle = { width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', boxSizing: 'border-box', margin: '5px 0' };

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    try {
      const res = await API.post('/login', { email, password });
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate(`/dashboard/accounts`); // Go to "My Accounts" on login
    } catch (err) {
      alert('Invalid login credentials');
      console.error("Login error:", err);
    }
  };

  return (
    <div style={pageStyle}>
      <h2>User Login</h2>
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