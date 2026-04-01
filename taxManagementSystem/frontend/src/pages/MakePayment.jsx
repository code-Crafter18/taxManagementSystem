import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api';

export default function MakePayment() {
  const { returnId } = useParams();
  const [payments, setPayments] = useState([]);

  const [amountPaid, setAmountPaid] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [pin, setPin] = useState('');

  const navigate = useNavigate();

  const pageStyle = { padding: '20px', maxWidth: '1000px', margin: 'auto' };
  const layoutStyle = { display: 'flex', gap: '40px', flexWrap: 'wrap' };
  const formSectionStyle = { flex: 1, minWidth: '300px', background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', height: 'fit-content' };
  const listSectionStyle = { flex: 2, minWidth: '400px' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '1rem', boxSizing: 'border-box', margin: '5px 0' };
  const buttonStyle = { width: '100%', padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', boxSizing: 'border-box', margin: '5px 0' };
  const tableStyle = { width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const thStyle = { background: '#004a99', color: 'white', padding: '12px 15px', textAlign: 'left' };
  const tdStyle = { padding: '12px 15px', borderBottom: '1px solid #ddd' };

  const fetchPayments = async () => {
    try {
      const res = await API.get(`/get_payments/${returnId}`);
      setPayments(res.data);
    } catch (err) {
      console.error("Could not fetch existing payments:", err);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, [returnId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const VALID_CARD_NUMBER = '1234123412341234';
    const VALID_PIN = '1234';

    if (cardNumber !== VALID_CARD_NUMBER || pin !== VALID_PIN) {
      alert('Invalid Card Number or PIN. Payment failed.');
      return; 
    }

    const dataToSubmit = {
      return_id: returnId,
      amount_paid: amountPaid,
      mode: 'Debit Card',
      status: 'Completed',
    };

    try {
      await API.post('/make_payment', dataToSubmit);
      alert('Payment successful!');

      navigate('/dashboard/view-returns');

    } catch (err) {
      console.error("Payment error:", err);
      alert('Payment failed.');
    }
  };

  return (
    <div style={pageStyle}>
      <div style={layoutStyle}>

        <div style={formSectionStyle}>
          <h2>Make Payment</h2>
          <p>For Return ID: <strong>{returnId}</strong></p>
          <form onSubmit={handleSubmit}>
            
            <input
              name="amount_paid"
              type="number"
              placeholder="Amount"
              value={amountPaid}
              onChange={(e) => setAmountPaid(e.target.value)}
              style={inputStyle}
              required
            />
            
            <input
              name="cardNumber"
              type="text"
              placeholder="Debit Card Number (16 digits)"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              style={inputStyle}
              maxLength={16}
              required
            />
            
            <input
              name="pin"
              type="password"
              placeholder="PIN (4 digits)"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              style={inputStyle}
              maxLength={4}
              required
            />
            
            <button type="submit" style={buttonStyle}>Pay Now</button>
          </form>
        </div>

        <div style={listSectionStyle}>
          <h3>Payment History for this Return</h3>
          {payments.length === 0 ? (
            <p>No payments made for this return yet.</p>
          ) : (
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Payment ID</th>
                  <th style={thStyle}>Date</th>
                  <th style={thStyle}>Amount</th>
                  <th style={thStyle}>Mode</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p, index) => (
                  <tr key={p.payment_id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white' }}>
                    <td style={tdStyle}>{p.payment_id}</td>
                    <td style={tdStyle}>{new Date(p.payment_date).toLocaleDateString()}</td>
                    <td style={tdStyle}>${p.amount_paid}</td>
                    <td style={tdStyle}>{p.mode}</td>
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