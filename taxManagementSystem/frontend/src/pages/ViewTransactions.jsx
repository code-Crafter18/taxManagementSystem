import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function ViewTransactions() {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState('');
  const [transactions, setTransactions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchAccounts = async () => {
      try {
        const res = await API.get(`/api/accounts/user/${user.user_id}`);
        setAccounts(res.data);
        if (res.data.length > 0) {
          setSelectedAccountId(res.data[0].account_id);
        }
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
      }
    };
    fetchAccounts();
  }, [navigate]);

  useEffect(() => {
    if (!selectedAccountId) return;
    const fetchTransactions = async () => {
      try {
        const res = await API.get(`/api/transactions/${selectedAccountId}`);
        setTransactions(res.data);
      } catch (err) {
        console.error("Failed to fetch transactions:", err);
      }
    };
    fetchTransactions();
  }, [selectedAccountId]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>View Transactions</h2>
      {accounts.length === 0 ? (
        <p>You must <a href="/dashboard/accounts">create a tax account</a> first.</p>
      ) : (
        <>
          <select 
            value={selectedAccountId} 
            onChange={(e) => setSelectedAccountId(e.target.value)}
            style={{ marginBottom: '20px', padding: '10px' }}
          >
            {accounts.map(acc => (
              <option key={acc.account_id} value={acc.account_id}>
                {acc.PAN_no} ({acc.tax_category})
              </option>
            ))}
          </select>
          
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Source/Description</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.transaction_id}>
                  <td>{new Date(t.date).toLocaleDateString()}</td>
                  <td style={{ color: t.type === 'Income' ? 'green' : 'red' }}>{t.type}</td>
                  <td>${t.amount}</td>
                  <td>{t.source_of_income}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
