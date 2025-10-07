# 🚀 Quick Start Guide

## Running the Application

### Terminal 1 - Backend (Already Running ✅)
```bash
cd /home/computer/Desktop/ankit/backend
mvn spring-boot:run
```
**Status:** Backend running on http://localhost:8080

### Terminal 2 - Frontend
```bash
cd /home/computer/Desktop/ankit
npm install
npm run dev
```
**Access:** Open http://localhost:5173 in your browser

---

## 🎯 Try These First!

### 1. Create Your First Account (30 seconds)
1. Click "➕ New Account"
2. Fill in:
   - Name: John Doe
   - Email: john@example.com
   - Phone: +91 9876543210
   - Type: Savings
   - Initial Deposit: ₹10000
3. Click "Create Account 🎉"
4. ✅ Account created with auto-generated number!

### 2. Create Second Account
- Repeat above with different details
- Initial Deposit: ₹5000

### 3. Transfer Money
1. Go to Home → Click first account card
2. Click "💸 Send Money"
3. Enter second account number
4. Amount: ₹2000
5. Click "Send Money"
6. ✅ See balances update instantly!

### 4. View Transaction History
1. Click any account → "📊 Transactions"
2. See your transfer recorded!
3. Search/filter transactions

### 5. Generate QR Code
1. Go to "📱 Scan & Pay" (navigation)
2. Enter your account number
3. See your unique QR code generated!
4. Click "Scan QR Code" to simulate payment

### 6. Pay a Bill
1. Quick Actions → "📄 Pay Bills"
2. Select "⚡ Electricity"
3. Enter account, bill number, amount
4. Click "Pay Bill"
5. ✅ Amount deducted, transaction recorded!

### 7. Check Rewards
1. Navigation → "🎁 Rewards"
2. See your progress
3. Total rewards earned shown at top

---

## 🎨 Navigation Guide

### Top Navigation Bar:
- 🏠 **Home** - Dashboard + All Accounts
- 💸 **Send** - Transfer money
- 💳 **Accounts** - View all accounts
- 📊 **Activity** - Transaction history
- ➕ **New Account** - Create account

### Quick Actions (Home Page):
- 💸 Send Money
- 📱 Scan QR
- 📄 Pay Bills
- 📞 Recharge
- 🎁 Rewards
- 📊 Statement

### Account Card Actions:
- 📊 Transactions - View history
- 💸 Send Money - Transfer from this account
- 🗑️ Delete - Remove account

---

## 💡 Tips

1. **Account Numbers** are auto-generated (12 digits)
2. **All balances** update in real-time
3. **Transaction history** is searchable
4. **QR codes** are unique per account
5. **Rewards** update based on activity
6. **Search** works on accounts and transactions

---

## 🐛 Troubleshooting

### Backend not starting?
```bash
cd backend
mvn clean
mvn spring-boot:run
```

### Frontend errors?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Can't connect?
- Check backend is running on port 8080
- Check frontend is running on port 5173
- Check CORS is enabled in backend

---

## 📝 Example Test Flow

```
1. Create Account "Alice" with ₹10,000
   → Account #: 123456789012
   
2. Create Account "Bob" with ₹5,000
   → Account #: 987654321098
   
3. Alice sends ₹2,000 to Bob
   → Alice balance: ₹8,000
   → Bob balance: ₹7,000
   
4. Bob pays electricity bill ₹500
   → Bob balance: ₹6,500
   
5. Alice pays via QR code ₹1,000
   → Alice balance: ₹7,000
   
6. Check transaction history
   → Alice: 2 transactions
   → Bob: 2 transactions
   
7. Check rewards
   → First Account Bonus: Completed ✓
   → Total earned: ₹250
```

---

## 🎉 Enjoy Your Banking App!

Everything is working realistically:
- ✅ Real balance calculations
- ✅ Transaction records
- ✅ QR code generation
- ✅ Bill payments
- ✅ Rewards tracking
- ✅ Complete audit trail

**Built with:** React + Spring Boot + H2 Database + Glassmorphism UI
