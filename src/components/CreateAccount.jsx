import { useState } from 'react';
import { accountService } from '../services/api';

export default function CreateAccount({ onAccountCreated }) {
  const [formData, setFormData] = useState({
    accountHolderName: '',
    email: '',
    phone: '',
    accountType: 'SAVINGS',
    balance: 0
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const account = await accountService.createAccount(formData);
      setMessage({ type: 'success', text: `Account created successfully! Account Number: ${account.accountNumber}` });
      setFormData({ accountHolderName: '', email: '', phone: '', accountType: 'SAVINGS', balance: 0 });
      if (onAccountCreated) onAccountCreated();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to create account' });
    }
  };

  return (
    <div className="content-card">
      <h2>➕ Create New Account</h2>
      <p style={{ marginBottom: '28px', opacity: 0.9 }}>
        Open a new bank account in minutes. Zero paperwork.
      </p>
      
      {message.text && (
        <div className={message.type}>{message.text}</div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>👤 Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={formData.accountHolderName}
              onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label>📧 Email Address</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label>📱 Phone Number</label>
            <input
              type="tel"
              placeholder="+91 9876543210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label>💼 Account Type</label>
            <select
              value={formData.accountType}
              onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
            >
              <option value="SAVINGS">💰 Savings Account</option>
              <option value="CURRENT">🏢 Current Account</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>💵 Initial Deposit (₹)</label>
          <input
            type="number"
            placeholder="Minimum ₹500"
            value={formData.balance}
            onChange={(e) => setFormData({ ...formData, balance: parseFloat(e.target.value) })}
            min="0"
            step="0.01"
          />
        </div>
        
        <button type="submit" className="btn btn-primary">Create Account 🎉</button>
      </form>
    </div>
  );
}
