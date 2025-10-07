import { useState, useEffect } from 'react';
import { transactionService } from '../services/api';

export default function TransactionHistory({ prefilledAccount }) {
  const [accountNumber, setAccountNumber] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (prefilledAccount) {
      setAccountNumber(prefilledAccount);
      loadTransactionsForAccount(prefilledAccount);
    }
  }, [prefilledAccount]);

  const loadTransactionsForAccount = async (accNum) => {
    setLoading(true);
    try {
      const data = await transactionService.getTransactions(accNum);
      setTransactions(data);
    } catch (error) {
      console.error('Error loading transactions:', error);
      setTransactions([]);
    }
    setLoading(false);
  };

  const loadTransactions = async () => {
    if (!accountNumber) return;
    
    setLoading(true);
    try {
      const data = await transactionService.getTransactions(accountNumber);
      setTransactions(data);
    } catch (error) {
      console.error('Error loading transactions:', error);
      setTransactions([]);
    }
    setLoading(false);
  };

  const filteredTransactions = transactions.filter(txn =>
    txn.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    txn.fromAccount.includes(searchTerm) ||
    txn.toAccount.includes(searchTerm)
  );

  const getTransactionIcon = (type) => {
    switch(type) {
      case 'DEPOSIT': return '💰';
      case 'WITHDRAWAL': return '💸';
      case 'TRANSFER': return '🔄';
      default: return '📝';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const isCredit = (txn) => txn.toAccount === accountNumber && txn.fromAccount !== accountNumber;

  return (
    <div className="content-card">
      <h2>📊 Transaction History</h2>
      <p style={{ marginBottom: '28px', opacity: 0.9 }}>
        View all your transaction records
      </p>

      <div className="form-group">
        <label>Account Number</label>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="text"
            placeholder="Enter account number"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            style={{ flex: 1 }}
          />
          <button className="btn btn-primary" onClick={loadTransactions}>
            View Transactions
          </button>
        </div>
      </div>

      {transactions.length > 0 && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      {loading && <div className="loading">⏳ Loading transactions...</div>}

      {!loading && transactions.length > 0 && (
        <>
          <div style={{ marginBottom: '16px', opacity: 0.8 }}>
            Total Transactions: <strong>{filteredTransactions.length}</strong>
          </div>
          
          <div className="transaction-list">
            {filteredTransactions.map(txn => (
              <div 
                key={txn.id} 
                className={`transaction-item ${txn.type.toLowerCase()}`}
              >
                <div className="transaction-details">
                  <div className="transaction-icon">
                    {getTransactionIcon(txn.type)}
                  </div>
                  <div className="transaction-info">
                    <h4>{txn.type}</h4>
                    <p>{txn.description || 'No description'}</p>
                    <p style={{ fontSize: '12px', opacity: 0.7 }}>
                      {formatDate(txn.timestamp)}
                    </p>
                    <p style={{ fontSize: '12px', opacity: 0.7 }}>
                      From: {txn.fromAccount} → To: {txn.toAccount}
                    </p>
                  </div>
                </div>
                <div className={`transaction-amount ${isCredit(txn) ? 'positive' : 'negative'}`}>
                  {isCredit(txn) ? '+' : '-'}₹{txn.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {!loading && accountNumber && transactions.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', opacity: 0.7 }}>
          No transactions found for this account
        </div>
      )}
    </div>
  );
}
