import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function AdminViewReturns() {
  const [returns, setReturns] = useState([]);
  const navigate = useNavigate();

  const pageStyle = { padding: '20px', maxWidth: '1200px', margin: 'auto' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const thStyle = { background: '#b30000', color: 'white', padding: '12px 15px', textAlign: 'left' };
  const tdStyle = { padding: '12px 15px', borderBottom: '1px solid #ddd' };
  const selectStyle = { padding: '8px', fontSize: '14px', borderRadius: '5px', border: '1px solid #ccc', boxSizing: 'border-box', margin: '5px 0' };
  const buttonStyle = { width: 'auto', padding: '8px 12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', marginLeft: '10px', boxSizing: 'border-box', margin: '5px 0' };

  const amountDueStyle = (dueAmount) => ({
    fontWeight: 'bold',
    color: dueAmount > 0 ? '#dc3545' : '#28a745'
  });

  useEffect(() => {
    const loggedInAdmin = JSON.parse(localStorage.getItem('admin'));
    if (!loggedInAdmin) {
      navigate('/admin');
      return;
    }
    fetchAllReturns();
  }, [navigate]);

  const fetchAllReturns = async () => {
    try {
      const res = await API.get('/api/admin/all_returns');
      setReturns(res.data);
    } catch (err) {
      console.error("Failed to fetch returns:", err);
      alert('Could not fetch returns.');
    }
  };

  const handleStatusChange = (e, returnId) => {
    const newStatus = e.target.value;
    setReturns(returns.map(ret => 
      ret.return_id === returnId ? { ...ret, status: newStatus } : ret
    ));
  };

  const handleUpdate = async (returnId, newStatus) => {
    try {
      await API.put(`/api/admin/return/${returnId}`, { status: newStatus });
      alert(`Return ${returnId} status updated to ${newStatus}`);
      fetchAllReturns();
    } catch (err) {
      console.error("Failed to update status:", err);
      alert('Failed to update status.');
    }
  };

  return (
    <div style={pageStyle}>
      <h2>All User Tax Returns</h2>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Return No.</th>
            <th style={thStyle}>Account ID</th>
            <th style={thStyle}>Fin. Year</th>
            <th style={thStyle}>Total Payable</th>
            <th style={thStyle}>Amount Paid</th>
            <th style={thStyle}>Amount Due</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {returns.map((ret, index) => {

            const taxPayable = parseFloat(ret.tax_payable) || 0;
            const taxPaid = parseFloat(ret.tax_paid) || 0;
            const amountDue = (taxPayable - taxPaid);

            return (
              <tr key={ret.return_id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={tdStyle}>{ret.return_no}</td>
                <td style={tdStyle}>{ret.account_id}</td>
                <td style={tdStyle}>{ret.financial_year}</td>

                <td style={tdStyle}>${taxPayable.toFixed(2)}</td>
                <td style={tdStyle}>${taxPaid.toFixed(2)}</td>
                <td style={tdStyle}>
                  <span style={amountDueStyle(amountDue)}>
                    ${amountDue.toFixed(2)}
                  </span>
                </td>

                <td style={tdStyle}>
                  <select 
                    value={ret.status} 
                    onChange={(e) => handleStatusChange(e, ret.return_id)}
                    style={selectStyle}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td style={tdStyle}>
                  <button 
                    onClick={() => handleUpdate(ret.return_id, ret.status)}
                    style={buttonStyle}
                  >
                    Update
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}