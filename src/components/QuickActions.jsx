export default function QuickActions({ onActionClick }) {
  const actions = [
    { id: 'send', icon: '💸', label: 'Send Money', color: '#667eea' },
    { id: 'qr', icon: '📱', label: 'Scan QR', color: '#764ba2' },
    { id: 'bills', icon: '📄', label: 'Pay Bills', color: '#10b981' },
    { id: 'recharge', icon: '📞', label: 'Recharge', color: '#f59e0b' },
    { id: 'rewards', icon: '🎁', label: 'Rewards', color: '#ec4899' },
    { id: 'statement', icon: '📊', label: 'Statement', color: '#3b82f6' }
  ];

  return (
    <div className="quick-actions">
      {actions.map(action => (
        <div
          key={action.id}
          className="quick-action-card"
          onClick={() => onActionClick && onActionClick(action.id)}
        >
          <div className="quick-action-icon">{action.icon}</div>
          <div className="quick-action-label">{action.label}</div>
        </div>
      ))}
    </div>
  );
}
