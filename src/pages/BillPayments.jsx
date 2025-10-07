import { useState } from 'react';
import { transactionService } from '../services/api';

export default function BillPayments() {
  const [billType, setBillType] = useState('electricity');
  const [formData, setFormData] = useState({
    accountNumber: '',
    billNumber: '',
    amount: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const billTypes = [
    { id: 'electricity', icon: '⚡', label: 'Electricity' },
    { id: 'water', icon: '💧', label: 'Water' },
    { id: 'gas', icon: '🔥', label: 'Gas' },
    { id: 'internet', icon: '🌐', label: 'Internet' },
    { id: 'mobile', icon: '📱', label: 'Mobile' },
    { id: 'dth', icon: '📺', label: 'DTH' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await transactionService.withdraw(
        formData.accountNumber,
        parseFloat(formData.amount),
        `Bill Payment - ${billType.toUpperCase()} - ${formData.billNumber}`
      );
      setMessage({ type: 'success', text: '✓ Bill paid successfully!' });
      setFormData({ accountNumber: '', billNumber: '', amount: '' });
    } catch (error) {
      setMessage({ type: 'error', text: '✗ Payment failed. Please try again.' });
    }
  };

  return (
    <div className="content-card">
      <h2>📄 Pay Bills</h2>

      <div className="tabs">
        {billTypes.map(type => (
          <button
            key={type.id}
            className={`tab-btn ${billType === type.id ? 'active' : ''}`}
            onClick={() => setBillType(type.id)}
          >
            {type.icon} {type.label}
          </button>
        ))}
      </div>

      {message.text && (
        <div className={message.type}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Your Account Number</label>
          <input
            type="text"
            placeholder="Enter your account number"
            value={formData.accountNumber}
            onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Bill/Consumer Number</label>
          <input
            type="text"
            placeholder="Enter bill number"
            value={formData.billNumber}
            onChange={(e) => setFormData({ ...formData, billNumber: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            min="1"
            step="0.01"
            required
          />
        </div>

        <button type="submit" className="btn btn-warning">Pay Bill</button>
      </form>
    </div>
  );
}
