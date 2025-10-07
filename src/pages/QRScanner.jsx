import { useState } from 'react';
import { transactionService } from '../services/api';

export default function QRScanner() {
  const [yourAccount, setYourAccount] = useState('');
  const [scannedAccount, setScannedAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showPayment, setShowPayment] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const generateQRCode = (accountNumber) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 200;
    
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 200, 200);
    
    const qrSize = 10;
    const padding = 20;
    const availableSize = 200 - (padding * 2);
    const blockSize = availableSize / qrSize;
    
    const data = accountNumber.split('').map(char => parseInt(char) || 0);
    
    for (let i = 0; i < qrSize; i++) {
      for (let j = 0; j < qrSize; j++) {
        const index = (i * qrSize + j) % data.length;
        const value = data[index];
        
        if ((i + j + value) % 2 === 0) {
          ctx.fillStyle = '#000000';
        } else {
          ctx.fillStyle = '#ffffff';
        }
        
        ctx.fillRect(
          padding + (j * blockSize),
          padding + (i * blockSize),
          blockSize - 1,
          blockSize - 1
        );
      }
    }
    
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(20, 20, 40, 40);
    ctx.fillRect(140, 20, 40, 40);
    ctx.fillRect(20, 140, 40, 40);
    
    return canvas.toDataURL();
  };

  const handleScanQR = () => {
    setScanning(true);
    setScanProgress(0);
    setMessage({ type: '', text: '' });
    
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            const dummyAccount = '1234' + Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
            setScannedAccount(dummyAccount);
            setShowPayment(true);
            setScanning(false);
            setMessage({ type: 'success', text: `✓ QR Code scanned! Merchant Account: ${dummyAccount}` });
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 50);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await transactionService.transfer(
        yourAccount,
        scannedAccount,
        parseFloat(amount),
        description || `QR Payment to ${scannedAccount}`
      );
      setMessage({ type: 'success', text: '✓ Payment successful!' });
      setAmount('');
      setDescription('');
      setShowPayment(false);
      setScanProgress(0);
    } catch (error) {
      setMessage({ type: 'error', text: '✗ Payment failed. Please check details.' });
    }
  };

  return (
    <div className="content-card">
      <h2>📱 Scan & Pay</h2>
      <p style={{ marginBottom: '28px', opacity: 0.9 }}>
        Scan merchant QR codes or share yours to receive payments
      </p>

      <div className="form-group">
        <label>Your Account Number</label>
        <input
          type="text"
          placeholder="Enter your account number"
          value={yourAccount}
          onChange={(e) => setYourAccount(e.target.value)}
        />
      </div>

      {message.text && (
        <div className={message.type}>{message.text}</div>
      )}

      {/* QR Scanner Section */}
      <div style={{ 
        background: 'rgba(0, 0, 0, 0.3)', 
        padding: '40px',
        borderRadius: '20px',
        marginBottom: '32px',
        border: '2px solid rgba(59, 130, 246, 0.3)'
      }}>
        <h3 style={{ marginBottom: '24px', fontSize: '18px', textAlign: 'center' }}>
          📸 Scan Merchant QR Code
        </h3>
        
        {!scanning && !showPayment && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '300px',
              height: '300px',
              margin: '0 auto 24px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px dashed rgba(96, 165, 250, 0.5)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)',
              }}></div>
              <div style={{ fontSize: '80px', opacity: 0.3 }}>📷</div>
            </div>
            <button 
              className="btn btn-primary" 
              onClick={handleScanQR}
              disabled={!yourAccount}
              style={{ fontSize: '16px', padding: '16px 40px' }}
            >
              🔍 Start Scanning
            </button>
          </div>
        )}

        {scanning && (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '300px',
              height: '300px',
              margin: '0 auto 24px',
              background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(59, 130, 246, 0.2))',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '3px solid rgba(96, 165, 250, 0.8)',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 0 40px rgba(59, 130, 246, 0.6), inset 0 0 40px rgba(59, 130, 246, 0.2)',
              animation: 'scannerPulse 1s ease-in-out infinite'
            }}>
              {/* Scanner corners */}
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                width: '40px',
                height: '40px',
                borderTop: '4px solid #60a5fa',
                borderLeft: '4px solid #60a5fa',
                borderRadius: '4px',
                animation: 'cornerPulse 1s ease-in-out infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderTop: '4px solid #60a5fa',
                borderRight: '4px solid #60a5fa',
                borderRadius: '4px',
                animation: 'cornerPulse 1s ease-in-out infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                width: '40px',
                height: '40px',
                borderBottom: '4px solid #60a5fa',
                borderLeft: '4px solid #60a5fa',
                borderRadius: '4px',
                animation: 'cornerPulse 1s ease-in-out infinite'
              }}></div>
              <div style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderBottom: '4px solid #60a5fa',
                borderRight: '4px solid #60a5fa',
                borderRadius: '4px',
                animation: 'cornerPulse 1s ease-in-out infinite'
              }}></div>

              {/* Scanning line */}
              <div style={{
                position: 'absolute',
                top: `${(scanProgress / 100) * 260 + 20}px`,
                left: '20px',
                right: '20px',
                height: '3px',
                background: 'linear-gradient(90deg, transparent, #60a5fa, transparent)',
                boxShadow: '0 0 20px #60a5fa',
                transition: 'top 0.05s linear'
              }}></div>

              {/* Grid overlay */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `
                  linear-gradient(rgba(96, 165, 250, 0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(96, 165, 250, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '30px 30px',
                opacity: 0.3
              }}></div>

              <div style={{ 
                fontSize: '100px',
                opacity: 0.2,
                animation: 'scanRotate 2s linear infinite'
              }}>📱</div>
            </div>
            
            <div style={{ 
              marginBottom: '16px',
              fontSize: '18px',
              fontWeight: '600',
              color: '#60a5fa'
            }}>
              🔍 Scanning... {scanProgress}%
            </div>
            <div style={{
              width: '300px',
              margin: '0 auto',
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '3px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${scanProgress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #3b82f6, #60a5fa)',
                borderRadius: '3px',
                transition: 'width 0.05s linear',
                boxShadow: '0 0 10px #60a5fa'
              }}></div>
            </div>
          </div>
        )}
      </div>



      {showPayment && (
        <form onSubmit={handlePayment} style={{ marginTop: '24px' }}>
          <div className="form-group">
            <label>🏪 Merchant Account</label>
            <input
              type="text"
              value={scannedAccount}
              readOnly
              style={{ background: 'rgba(59, 130, 246, 0.1)', border: '2px solid rgba(59, 130, 246, 0.5)' }}
            />
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter amount to pay"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label>Note (Optional)</label>
            <input
              type="text"
              placeholder="Add a payment note"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn btn-success" style={{ flex: 1 }}>
              💳 Pay Now
            </button>
            <button 
              type="button" 
              className="btn" 
              onClick={() => {
                setShowPayment(false);
                setScannedAccount('');
                setScanProgress(0);
              }}
              style={{ 
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white'
              }}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      )}

      {/* Your QR Code Section */}
      <div style={{ 
        marginTop: '48px', 
        borderTop: '2px solid rgba(96, 165, 250, 0.3)', 
        paddingTop: '32px' 
      }}>
        <h3 style={{ marginBottom: '24px', fontSize: '18px', textAlign: 'center' }}>
          Your QR Code to Receive Payments
        </h3>
        
        {yourAccount ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              background: 'white',
              padding: '24px',
              borderRadius: '20px',
              display: 'inline-block',
              boxShadow: '0 8px 32px rgba(59, 130, 246, 0.3)',
              border: '3px solid rgba(59, 130, 246, 0.5)',
              position: 'relative',
              animation: 'qrGlow 2s ease-in-out infinite'
            }}>
              <img 
                src={generateQRCode(yourAccount)} 
                alt="QR Code" 
                style={{ display: 'block', borderRadius: '12px' }}
              />
              <p style={{ 
                color: '#1e3a8a', 
                marginTop: '16px', 
                fontWeight: '700',
                fontSize: '14px',
                fontFamily: 'monospace',
                letterSpacing: '2px'
              }}>
                {yourAccount}
              </p>
            </div>
            <p style={{ marginTop: '20px', opacity: 0.9, fontSize: '15px' }}>
              💡 Share this QR code to receive instant payments
            </p>
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            border: '2px dashed rgba(96, 165, 250, 0.3)'
          }}>
            <p style={{ opacity: 0.7, fontSize: '15px' }}>
              ⚠️ Enter your account number above to generate your QR code
            </p>
          </div>
        )}
      </div>


    </div>
  );
}
