import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import CreateAccount from './components/CreateAccount';
import AccountList from './components/AccountList';
import QuickActions from './components/QuickActions';
import SendMoney from './pages/SendMoney';
import QRScanner from './pages/QRScanner';
import BillPayments from './pages/BillPayments';
import Rewards from './pages/Rewards';
import TransactionHistory from './pages/TransactionHistory';
import './styles/App.css';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedAccount, setSelectedAccount] = useState('');

  useEffect(() => {
    const handleViewTransactions = (e) => {
      setSelectedAccount(e.detail);
      setActivePage('transactions');
    };

    const handleSendMoney = (e) => {
      setSelectedAccount(e.detail);
      setActivePage('send');
    };

    window.addEventListener('viewTransactions', handleViewTransactions);
    window.addEventListener('sendMoney', handleSendMoney);

    return () => {
      window.removeEventListener('viewTransactions', handleViewTransactions);
      window.removeEventListener('sendMoney', handleSendMoney);
    };
  }, []);

  const handleAccountCreated = () => {
    setRefreshKey(prev => prev + 1);
    setActivePage('home');
  };

  const handleQuickAction = (actionId) => {
    const actionMap = {
      'send': 'send',
      'qr': 'qr',
      'bills': 'bills',
      'recharge': 'bills',
      'rewards': 'rewards',
      'statement': 'transactions'
    };
    setActivePage(actionMap[actionId] || 'home');
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>
            <div className="logo">₹</div>
            PayBank
          </h1>
          <nav className="nav">
            <button 
              className={`nav-btn ${activePage === 'home' ? 'active' : ''}`}
              onClick={() => {
                setActivePage('home');
                setSelectedAccount('');
              }}
            >
              🏠 Home
            </button>
            <button 
              className={`nav-btn ${activePage === 'send' ? 'active' : ''}`}
              onClick={() => {
                setActivePage('send');
                setSelectedAccount('');
              }}
            >
              💸 Send
            </button>
            <button 
              className={`nav-btn ${activePage === 'accounts' ? 'active' : ''}`}
              onClick={() => {
                setActivePage('accounts');
                setSelectedAccount('');
              }}
            >
              💳 Accounts
            </button>
            <button 
              className={`nav-btn ${activePage === 'transactions' ? 'active' : ''}`}
              onClick={() => {
                setActivePage('transactions');
                setSelectedAccount('');
              }}
            >
              📊 Activity
            </button>
            <button 
              className={`nav-btn ${activePage === 'create' ? 'active' : ''}`}
              onClick={() => {
                setActivePage('create');
                setSelectedAccount('');
              }}
            >
              ➕ New Account
            </button>
          </nav>
        </header>

        <main>
          {activePage === 'home' && (
            <>
              <QuickActions onActionClick={handleQuickAction} />
              <Dashboard key={refreshKey} />
              <AccountList refresh={refreshKey} />
            </>
          )}
          {activePage === 'send' && <SendMoney prefilledAccount={selectedAccount} />}
          {activePage === 'qr' && <QRScanner />}
          {activePage === 'bills' && <BillPayments />}
          {activePage === 'rewards' && <Rewards />}
          {activePage === 'create' && <CreateAccount onAccountCreated={handleAccountCreated} />}
          {activePage === 'accounts' && <AccountList refresh={refreshKey} />}
          {activePage === 'transactions' && <TransactionHistory prefilledAccount={selectedAccount} />}
        </main>
      </div>
    </div>
  );
}

export default App;
