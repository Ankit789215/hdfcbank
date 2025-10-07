import { useState, useEffect } from 'react';
import { transactionService } from '../services/api';

export default function SendMoney({ prefilledAccount }) {
  const [formData, setFormData] = useState({
    fromAccount: '',
    toAccount: '',
    amount: '',
    description: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (prefilledAccount) {
      setFormData(prev => ({ ...prev, fromAccount: prefilledAccount }));
    }
  }, [prefilledAccount]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await transactionService.transfer(
        formData.fromAccount,
        formData.toAccount,
        parseFloat(formData.amount),
        formData.description
      );
      setMessage({ type: 'success', text: '✓ Money sent successfully!' });
      setFormData({ fromAccount: '', toAccount: '', amount: '', description: '' });
    } catch (error) {
      setMessage({ type: 'error', text: '✗ Transfer failed. Please check details.' });
    }
  };

  return (
    <div className="content-card">
      <h2>💸 Send Money</h2>
      
      {message.text && (
        <div className={message.type}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>From Account</label>
            <input
              type="text"
              placeholder="Enter your account number"
              value={formData.fromAccount}
              onChange={(e) => setFormData({ ...formData, fromAccount: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>To Account / UPI ID</label>
            <input
              type="text"
              placeholder="Enter recipient account"
              value={formData.toAccount}
              onChange={(e) => setFormData({ ...formData, toAccount: e.target.value })}
              required
            />
          </div>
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

        <div className="form-group">
          <label>Note (Optional)</label>
          <input
            type="text"
            placeholder="Add a note"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <button type="submit" className="btn btn-success">Send Money</button>
      </form>
    </div>
  );
}
