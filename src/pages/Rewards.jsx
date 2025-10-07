import { useState, useEffect } from 'react';
import { accountService } from '../services/api';

export default function Rewards() {
  const [totalRewards, setTotalRewards] = useState(0);
  const [rewards, setRewards] = useState([
    { id: 1, title: 'Cashback Offer', amount: 100, desc: 'Complete 5 transactions', progress: 0, target: 5 },
    { id: 2, title: 'Referral Bonus', amount: 500, desc: 'Refer 3 friends', progress: 0, target: 3 },
    { id: 3, title: 'Bill Payment Reward', amount: 50, desc: 'Pay 3 bills', progress: 0, target: 3 },
    { id: 4, title: 'First Account Bonus', amount: 250, desc: 'Create your first account', progress: 0, target: 1 }
  ]);

  useEffect(() => {
    loadRewards();
  }, []);

  const loadRewards = async () => {
    try {
      const accounts = await accountService.getAllAccounts();
      const accountCount = accounts.length;
      
      const updatedRewards = [...rewards];
      updatedRewards[3].progress = Math.min(accountCount, 1);
      updatedRewards[0].progress = Math.min(accountCount * 2, 5);
      updatedRewards[2].progress = Math.min(accountCount, 3);
      updatedRewards[1].progress = Math.min(Math.floor(accountCount / 2), 3);
      
      setRewards(updatedRewards);
      
      const earned = updatedRewards.reduce((sum, reward) => {
        if (reward.progress >= reward.target) {
          return sum + reward.amount;
        }
        return sum;
      }, 0);
      setTotalRewards(earned);
    } catch (error) {
      console.error('Error loading rewards:', error);
    }
  };

  return (
    <div className="content-card">
      <h2>🎁 Rewards & Offers</h2>
      <p style={{ marginBottom: '32px', opacity: 0.9 }}>
        Earn rewards and cashback on every transaction!
      </p>

      <div style={{ 
        background: 'linear-gradient(135deg, #2563eb, #3b82f6)', 
        padding: '24px', 
        borderRadius: '16px',
        marginBottom: '32px',
        textAlign: 'center',
        border: '2px solid rgba(96, 165, 250, 0.5)',
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)'
      }}>
        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '8px' }}>Total Rewards Earned</div>
        <div style={{ fontSize: '42px', fontWeight: '700' }}>₹{totalRewards.toLocaleString()}</div>
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
        {rewards.map(reward => {
          const progressPercent = Math.floor((reward.progress / reward.target) * 100);
          const isCompleted = reward.progress >= reward.target;
          
          return (
            <div key={reward.id} className="transaction-item" style={{ flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}>
              {isCompleted && (
                <div className="reward-badge">✓ Completed</div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', marginBottom: '12px' }}>
                <div>
                  <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>{reward.title}</h4>
                  <p style={{ fontSize: '14px', opacity: 0.8 }}>{reward.desc}</p>
                </div>
                <div style={{ fontSize: '24px', fontWeight: '700', color: isCompleted ? '#10b981' : '#ffd700' }}>
                  ₹{reward.amount}
                </div>
              </div>

              <div style={{ width: '100%', background: 'rgba(255, 255, 255, 0.1)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  width: `${progressPercent}%`,
                  height: '100%',
                  background: isCompleted ? '#10b981' : 'linear-gradient(90deg, #2563eb, #60a5fa)',
                  transition: 'width 0.5s ease',
                  boxShadow: isCompleted ? '0 0 10px #10b981' : '0 0 10px #60a5fa'
                }}></div>
              </div>
              <p style={{ fontSize: '12px', marginTop: '8px', opacity: 0.7 }}>
                {reward.progress} / {reward.target} • {progressPercent}% Complete
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
