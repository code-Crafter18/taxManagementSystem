import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function ManageAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    PAN_no: '',
    GSTIN_no: '',
    tax_category: 'Individual',
  });
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const pageStyle = { padding: '20px', maxWidth: '1200px', margin: 'auto' };
  const layoutStyle = { display: 'flex', gap: '40px', flexWrap: 'wrap' };
  const formSectionStyle = { flex: 1, minWidth: '350px', background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const listSectionStyle = { flex: 2, minWidth: '400px' };
  const formStyle = { display: 'grid', gap: '15px' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '1rem', boxSizing: 'border-box', margin: '5px 0' };
  const buttonStyle = { width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', boxSizing: 'border-box', margin: '5px 0' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const thStyle = { background: '#004a99', color: 'white', padding: '12px 15px', textAlign: 'left' };
  const tdStyle = { padding: '12px 15px', borderBottom: '1px solid #ddd' };

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem('user'));
    if (!loggedInUser) {
      navigate('/login');
      return;
    }
    setUser(loggedInUser);
    fetchAccounts(loggedInUser.user_id);
  }, [navigate]);

  const fetchAccounts = async (userId) => {
    try {
      const res = await API.get(`/api/accounts/user/${userId}`);
      setAccounts(res.data);
    } catch (err) {
      console.error("Failed to fetch accounts:", err);
      alert('Failed to fetch accounts.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.PAN_no) {
      alert('PAN Number is required.');
      return;
    }
    try {
      await API.post('/api/accounts', {
        ...formData,
        user_id: user.user_id,
      });
      alert('Tax Account created successfully!');
      setFormData({ PAN_no: '', GSTIN_no: '', tax_category: 'Individual' });
      fetchAccounts(user.user_id);
    } catch (err) {
      console.error("Failed to create account:", err);
      const message = err.response?.data?.message || err.message;
      alert(`Failed to create account: ${message}`);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={layoutStyle}>

        <div style={formSectionStyle}>
          <h2>Create New Tax Account</h2>
          <form onSubmit={handleSubmit} style={formStyle}>
            <input
              name="PAN_no"
              placeholder="PAN Number (Required)"
              value={formData.PAN_no}
              onChange={handleChange}
              style={inputStyle}
              required
            />
            <input
              name="GSTIN_no"
              placeholder="GSTIN Number (Optional)"
              value={formData.GSTIN_no}
              onChange={handleChange}
              style={inputStyle}
            />
            <select name="tax_category" value={formData.tax_category} onChange={handleChange} style={inputStyle}>
              <option value="Individual">Individual</option>
              <option value="Business">Business</option>
              <option value="HUF">HUF</option>
            </select>
            <button type="submit" style={buttonStyle}>Create Account</button>
          </form>
        </div>

        <div style={listSectionStyle}>
          <h2>My Existing Tax Accounts</h2>
          {accounts.length === 0 ? (
            <p>You have not created any tax accounts yet.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Account ID</th>
                  <th style={thStyle}>PAN Number</th>
                  <th style={thStyle}>GSTIN Number</th>
                  <th style={thStyle}>Category</th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc, index) => (
                  <tr key={acc.account_id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                    <td style={tdStyle}>{acc.account_id}</td>
                    <td style={tdStyle}>{acc.PAN_no}</td>
                    <td style={tdStyle}>{acc.GSTIN_no || 'N/A'}</td>
                    <td style={tdStyle}>{acc.tax_category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}