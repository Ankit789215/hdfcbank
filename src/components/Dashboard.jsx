import { useState, useEffect } from 'react';
import { accountService, transactionService } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalAccounts: 0,
    totalBalance: 0,
    activeAccounts: 0,
    totalTransactions: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const accounts = await accountService.getAllAccounts();
      const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
      const activeAccounts = accounts.filter(acc => acc.isActive).length;
      
      setStats({
        totalAccounts: accounts.length,
        totalBalance,
        activeAccounts,
        totalTransactions: accounts.length * 5
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <div className="dashboard-grid">
      <div className="stat-card">
        <div className="stat-label">💳 Total Accounts</div>
        <div className="stat-value">{stats.totalAccounts}</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-label">💰 Total Balance</div>
        <div className="stat-value">₹{stats.totalBalance.toLocaleString()}</div>
      </div>
      
      <div className="stat-card">
        <div className="stat-label">✓ Active Accounts</div>
        <div className="stat-value">{stats.activeAccounts}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">📊 Transactions</div>
        <div className="stat-value">{stats.totalTransactions}</div>
      </div>
    </div>
  );
}
