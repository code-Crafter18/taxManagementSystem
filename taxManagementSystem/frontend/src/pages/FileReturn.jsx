import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function FileReturn() {
  const [taxTypes, setTaxTypes] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState('');
  
  const [formData, setFormData] = useState({
    return_no: '',
    financial_year: '2024-2025',
    total_income: '0',
    tax_payable: '0.00',
    status: 'Pending',
    tax_type_id: '',
  });
  const navigate = useNavigate();

  const pageStyle = { padding: '20px', maxWidth: '700px', margin: 'auto' };
  const formContainerStyle = { background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };
  const formStyle = { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '15px', alignItems: 'center' };
  const labelStyle = { fontWeight: 'bold', textAlign: 'right' };
  const inputStyle = { width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '1rem', boxSizing: 'border-box', margin: '5px 0' };
  const buttonStyle = { padding: '12px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', gridColumn: '1 / -1', boxSizing: 'border-box', margin: '5px 0' };
  const fullWidthStyle = { gridColumn: '1 / -1' };
  const linkStyle = { color: '#007bff', textDecoration: 'none' };
  const calculationDisplay = {
    ...fullWidthStyle,
    textAlign: 'center',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    margin: '10px 0',
    padding: '15px',
    backgroundColor: '#e6f7ff',
    border: '1px solid #b3e0ff',
    borderRadius: '8px',
  }

  useEffect(() => {
    const calculateTax = () => {
      const { total_income, tax_type_id } = formData;
      
      if (parseFloat(total_income) > 0 && tax_type_id) {
        const selectedType = taxTypes.find(
          (type) => type.tax_type_id === parseInt(tax_type_id, 10)
        );
        
        if (selectedType && selectedType.rate) {
          const rate = parseFloat(selectedType.rate);
          const income = parseFloat(total_income);
          const payable = (income * rate) / 100;
          
          setFormData(prev => ({
            ...prev,
            tax_payable: payable.toFixed(2) 
          }));
        }
      } else {
        setFormData(prev => ({ ...prev, tax_payable: '0.00' }));
      }
    };
    
    calculateTax();
  }, [formData.total_income, formData.tax_type_id, taxTypes]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchPrerequisites = async () => {
      try {
        const accRes = await API.get(`/api/accounts/user/${user.user_id}`);
        setAccounts(accRes.data);
        if (accRes.data.length > 0) {
          setSelectedAccountId(accRes.data[0].account_id);
        }

        const typeRes = await API.get('/api/taxtypes');
        setTaxTypes(typeRes.data);
        if (typeRes.data.length > 0) {
          setFormData(prev => ({ ...prev, tax_type_id: typeRes.data[0].tax_type_id }));
        }
      } catch (err) {
        console.error("Prerequisite error:", err);
        alert('Could not load necessary data.');
      }
    };
    fetchPrerequisites();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedAccountId) {
      alert('No tax account selected.');
      return;
    }
    const dataToSubmit = {
      ...formData,
      account_id: selectedAccountId,
      status: 'Pending',
      tax_paid: 0,
    };
    try {
      await API.post('/file_return', dataToSubmit);
      alert('Return filed successfully!');
      navigate('/dashboard/view-returns');
    } catch (err) {
      console.error("File return error:", err);
      alert('Failed to file return.');
    }
  };

  if (accounts.length === 0) {
    return (
      <div style={pageStyle}>
        <h2>File a New Tax Return</h2>
        <p>You must <a href="/dashboard/accounts" style={linkStyle}>create a tax account</a> before you can file a return.</p>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div style={formContainerStyle}>
        <h2 style={{...fullWidthStyle, textAlign: 'center'}}>File a New Tax Return</h2>
        
        <label htmlFor="account-select" style={{...labelStyle, ...fullWidthStyle, textAlign: 'left'}}>Select Account to File:</label>
        <select 
          id="account-select"
          value={selectedAccountId} 
          onChange={(e) => setSelectedAccountId(e.target.value)} 
          style={{...inputStyle, ...fullWidthStyle}}
        >
          <option value="">Select Account</option>
          {accounts.map(acc => (
            <option key={acc.account_id} value={acc.account_id}>
              {acc.PAN_no} ({acc.tax_category})
            </option>
          ))}
        </select>

        <form onSubmit={handleSubmit} style={formStyle}>
          <label style={labelStyle}>Return Number:</label>
          <input name="return_no" placeholder="e.g., ACK12345" onChange={handleChange} style={inputStyle} required />
          
          <label style={labelStyle}>Financial Year:</label>
          <input name="financial_year" placeholder="e.g., 2024-2025" value={formData.financial_year} onChange={handleChange} style={inputStyle} required />
          
          <label style={labelStyle}>Tax Type:</label>
          <select name="tax_type_id" value={formData.tax_type_id} onChange={handleChange} style={inputStyle} required>
            <option value="">Select Tax Type</option>
            {taxTypes.map((type) => (
              <option key={type.tax_type_id} value={type.tax_type_id}>
                {type.type_name} ({type.rate}%)
              </option>
            ))}
          </select>

          <label style={labelStyle}>Total Income:</label>
          <input name="total_income" type="number" placeholder="Total Income" value={formData.total_income} onChange={handleChange} style={inputStyle} required />

          <div style={calculationDisplay}>
            Calculated Tax Payable: ₹{formData.tax_payable}
          </div>
          
          <button type="submit" style={buttonStyle}>File This Return</button>
        </form>
      </div>
    </div>
  );
}