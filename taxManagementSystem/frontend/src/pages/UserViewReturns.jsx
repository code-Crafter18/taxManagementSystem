import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

export default function UserViewReturns() {
  const [returns, setReturns] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState('');
  const navigate = useNavigate();

  const pageStyle = { padding: '20px', maxWidth: '1200px', margin: 'auto' };
  const linkStyle = { color: '#007bff', textDecoration: 'none' };
  const selectStyle = { marginBottom: '20px', padding: '10px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc', minWidth: '300px' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const thStyle = { background: '#004a99', color: 'white', padding: '12px 15px', textAlign: 'left' };
  const tdStyle = { padding: '12px 15px', borderBottom: '1px solid #ddd' };
  const buttonStyle = { width: 'auto', padding: '8px 12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', boxSizing: 'border-box', margin: '5px 0' };
  const statusStyle = (status) => ({
    fontWeight: 'bold',
    padding: '5px 8px',
    borderRadius: '5px',
    color: 'white',
    backgroundColor: status === 'Approved' ? '#28a745' : (status === 'Pending' ? '#ffc107' : (status === 'Payment Done' ? '#17a2b8' : '#dc3545')),
    display: 'inline-block'
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchAccounts = async () => {
      try {
        const accRes = await API.get(`/api/accounts/user/${user.user_id}`);
        setAccounts(accRes.data);
        if (accRes.data.length > 0) {
          setSelectedAccountId(accRes.data[0].account_id);
        }
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
      }
    };
    fetchAccounts();
  }, [navigate]);

  useEffect(() => {
    if (!selectedAccountId) {
      setReturns([]);
      return;
    }
    const fetchReturns = async () => {
      try {
        const returnsRes = await API.get(`/get_returns/${selectedAccountId}`);
        setReturns(returnsRes.data);
      } catch (err) {
        console.error("Could not fetch returns:", err);
        alert('Could not fetch returns.');
      }
    };
    fetchReturns();
  }, [selectedAccountId]);

  return (
    <div style={pageStyle}>
      <h2>My Tax Returns</h2>
      {accounts.length === 0 ? (
        <p>You must <a href="/dashboard/accounts" style={linkStyle}>create a tax account</a> first.</p>
      ) : (
        <>
          <label htmlFor="account-select" style={{marginRight: '10px'}}>Select Account:</label>
          <select 
            id="account-select"
            value={selectedAccountId} 
            onChange={(e) => setSelectedAccountId(e.target.value)}
            style={selectStyle}
          >
            {accounts.map(acc => (
              <option key={acc.account_id} value={acc.account_id}>
                {acc.PAN_no} ({acc.tax_category})
              </option>
            ))}
          </select>
          
          {returns.length === 0 ? (
            <p>No returns found for this account.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Return No.</th>
                  <th style={thStyle}>Fin. Year</th>
                  <th style={thStyle}>Tax Payable</th>
                  <th style={thStyle}>Tax Paid</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {returns.map((ret, index) => (
                  <tr key={ret.return_id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                    <td style={tdStyle}>{ret.return_no}</td>
                    <td style={tdStyle}>{ret.financial_year}</td>
                    <td style={tdStyle}>₹{ret.tax_payable}</td>
                    <td style={tdStyle}>₹{ret.tax_paid}</td>
                    <td style={tdStyle}>
                      <span style={statusStyle(ret.status)}>{ret.status}</span>
                    </td>
                    <td style={tdStyle}>
                      <Link to={`/dashboard/make-payment/${ret.return_id}`}>
                        <button style={buttonStyle}>Make Payment</button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
}