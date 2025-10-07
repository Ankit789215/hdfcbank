import { useState, useEffect } from 'react';
import { accountService } from '../services/api';

export default function AccountList({ refresh }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadAccounts();
  }, [refresh]);

  const loadAccounts = async () => {
    try {
      const data = await accountService.getAllAccounts();
      setAccounts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading accounts:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (accountNumber) => {
    if (window.confirm('Are you sure you want to delete this account?')) {
      try {
        await accountService.deleteAccount(accountNumber);
        loadAccounts();
      } catch (error) {
        alert('Failed to delete account');
      }
    }
  };

  const filteredAccounts = accounts.filter(account =>
    account.accountHolderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.accountNumber.includes(searchTerm) ||
    account.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading">⏳ Loading accounts...</div>;

  return (
    <div className="content-card">
      <h2>💳 All Accounts</h2>
      
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search by name, account number, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="account-list">
        {filteredAccounts.map(account => (
          <div key={account.id} className="account-card">
            <div className="account-chip"></div>
            <div className="account-number">{account.accountNumber}</div>
            <div className="account-holder">{account.accountHolderName}</div>
            <div className="account-balance">₹{account.balance.toLocaleString()}</div>
            <div className="account-balance-label">Available Balance</div>
            <div style={{ fontSize: '13px', opacity: 0.7, marginTop: '12px' }}>
              {account.accountType} • {account.email}
            </div>
            <div className="account-actions">
              <button 
                className="btn btn-small"
                onClick={() => {
                  window.scrollTo(0, 0);
                  const event = new CustomEvent('viewTransactions', { detail: account.accountNumber });
                  window.dispatchEvent(event);
                }}
              >
                📊 Transactions
              </button>
              <button 
                className="btn btn-small"
                onClick={() => {
                  const event = new CustomEvent('sendMoney', { detail: account.accountNumber });
                  window.dispatchEvent(event);
                }}
              >
                💸 Send Money
              </button>
              <button className="btn btn-small btn-danger" onClick={() => handleDelete(account.accountNumber)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredAccounts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', opacity: 0.7 }}>
          No accounts found
        </div>
      )}
    </div>
  );
}
