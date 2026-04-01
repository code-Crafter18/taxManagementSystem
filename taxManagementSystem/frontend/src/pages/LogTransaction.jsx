import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function LogTransaction() {
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    account_id: '',
    type: 'Income',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    source_of_income: '',
  });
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
          setFormData(prev => ({ ...prev, account_id: res.data[0].account_id }));
        }
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
      }
    };
    fetchAccounts();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.account_id) {
      alert('Please select a tax account.');
      return;
    }
    try {
      await API.post('/api/transactions', formData);
      alert('Transaction logged successfully!');
      navigate('/dashboard/view-transactions');
    } catch (err) {
      console.error("Failed to log transaction:", err);
      alert('Failed to log transaction.');
    }
  };

  if (accounts.length === 0) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Log a Transaction</h2>
        <p>You must <a href="/dashboard/accounts">create a tax account</a> before you can log transactions.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Log a New Transaction</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '15px', maxWidth: '500px' }}>
        <select name="account_id" value={formData.account_id} onChange={handleChange}>
          <option value="">Select Account</option>
          {accounts.map(acc => (
            <option key={acc.account_id} value={acc.account_id}>
              {acc.PAN_no} ({acc.tax_category})
            </option>
          ))}
        </select>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />
        <input
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <input
          name="source_of_income"
          placeholder="Source (e.g., Salary, Office Supplies)"
          value={formData.source_of_income}
          onChange={handleChange}
          required
        />
        <button type="submit">Log Transaction</button>
      </form>
    </div>
  );
}
