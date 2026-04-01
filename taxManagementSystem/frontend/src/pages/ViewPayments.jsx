import { useState, useEffect } from 'react';
import API from '../api';

export default function ViewPayments() {
  const [payments, setPayments] = useState([]);

  const pageStyle = { padding: '20px', maxWidth: '1200px', margin: 'auto' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const thStyle = { background: '#004a99', color: 'white', padding: '12px 15px', textAlign: 'left' };
  const tdStyle = { padding: '12px 15px', borderBottom: '1px solid #ddd' };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      console.error("User not found, but this page should be protected.");
      return;
    }

    const fetchPayments = async () => {
      try {
        const res = await API.get(`/api/payments/user/${user.user_id}`);
        setPayments(res.data);
      } catch (err) {
        console.error("Failed to fetch payments:", err);
        alert('Failed to fetch payment history.');
      }
    };

    fetchPayments();
  }, []);

  return (
    <div style={pageStyle}>
      <h2>My Payment History</h2>
      {payments.length === 0 ? (
        <p>You have not made any payments yet.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Payment ID</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Amount Paid</th>
              <th style={thStyle}>Mode</th>
              <th style={thStyle}>Return No.</th>
              <th style={thStyle}>Financial Year</th>
              <th style={thStyle}>Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p, index) => (
              <tr key={p.payment_id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={tdStyle}>{p.payment_id}</td>
                <td style={tdStyle}>{new Date(p.payment_date).toLocaleDateString()}</td>
                <td style={tdStyle}>${p.amount_paid}</td>
                <td style={tdStyle}>{p.mode}</td>
                <td style={tdStyle}>{p.return_no}</td>
                <td style={tdStyle}>{p.financial_year}</td>
                <td style={tdStyle}>{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}