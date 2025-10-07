# 🏦 Bank Management System

A modern, full-stack bank management system with **Google Pay-inspired features**, glassmorphism UI, and Spring Boot backend.

## ✨ Features

### 💳 Account Management
- ✅ Create accounts with auto-generated account numbers
- ✅ View all accounts with search functionality
- ✅ Real-time balance updates
- ✅ Account deletion with confirmation

### 💸 Transactions
- ✅ Send Money - Transfer between accounts
- ✅ Deposit & Withdraw funds
- ✅ Complete transaction history with filters
- ✅ Real-time transaction records
- ✅ View transactions per account

### 📱 Google Pay Features
- ✅ **QR Code Scanner** - Generate and scan QR codes for payments
- ✅ **Bill Payments** - Pay electricity, water, gas, internet, mobile, DTH bills
- ✅ **Rewards System** - Earn cashback and track progress
- ✅ Quick Actions Dashboard

### 🎨 Modern UI
- ✅ Glassmorphism design with blur effects
- ✅ Smooth animations and hover effects
- ✅ Beautiful gradient backgrounds
- ✅ Responsive mobile-friendly design
- ✅ Search and filter functionality

## Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 with animations

**Backend:**
- Java 17
- Spring Boot 3.2
- Spring Data JPA
- H2 Database (in-memory)

## Getting Started

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Run Spring Boot application:

**Option 1 - Using Maven Wrapper (Recommended):**
```bash
mvn spring-boot:run
```

**Option 2 - Build and run JAR:**
```bash
mvn clean package
java -jar target/management-1.0.0.jar
```

**Option 3 - Run from IDE:**
- Open `BankManagementApplication.java` and run the main method

Backend will run on `http://localhost:8080`

**Note:** Make sure you have Java 17+ and Maven installed

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🎯 How to Use

### 1. Create an Account
- Click "➕ New Account" in the navigation
- Fill in your details (name, email, phone, account type)
- Add initial deposit (optional)
- Account number is auto-generated!

### 2. Send Money
- Click on an account card → "💸 Send Money"
- Or use Quick Actions → "Send Money"
- Enter recipient account and amount
- Money transfers instantly with transaction record

### 3. QR Code Payments
- Go to "📱 Scan & Pay"
- Enter your account number
- Generate your QR code to receive payments
- Click "Scan QR Code" to simulate scanning and pay

### 4. Pay Bills
- Click "📄 Pay Bills" from Quick Actions
- Select bill type (electricity, water, gas, etc.)
- Enter bill number and amount
- Payment is deducted from your account

### 5. View Transaction History
- Click on any account → "📊 Transactions"
- Search and filter transactions
- See all deposits, withdrawals, and transfers
- Real-time transaction records

### 6. Track Rewards
- Visit "🎁 Rewards" section
- See progress on cashback offers
- Track total rewards earned
- Unlock bonuses by completing goals

## 🚀 API Endpoints

### Accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts` - Get all accounts
- `GET /api/accounts/{accountNumber}` - Get specific account
- `PUT /api/accounts/{accountNumber}` - Update account details
- `DELETE /api/accounts/{accountNumber}` - Delete account

### Transactions
- `POST /api/transactions/deposit` - Deposit money
  ```json
  { "accountNumber": "123456789012", "amount": 1000, "description": "Deposit" }
  ```
- `POST /api/transactions/withdraw` - Withdraw money
  ```json
  { "accountNumber": "123456789012", "amount": 500, "description": "Withdrawal" }
  ```
- `POST /api/transactions/transfer` - Transfer between accounts
  ```json
  { 
    "fromAccount": "123456789012", 
    "toAccount": "987654321098", 
    "amount": 2000,
    "description": "Payment"
  }
  ```
- `GET /api/transactions/{accountNumber}` - Get all transactions for account

## Color Scheme

- Primary: #2563eb (Blue)
- Secondary: #7c3aed (Purple)
- Success: #10b981 (Green)
- Danger: #ef4444 (Red)
- Gradient Background: Purple to Blue

## Project Structure

```
ankit/
├── backend/                  # Spring Boot backend
│   ├── src/main/java/
│   │   └── com/bank/management/
│   │       ├── controller/   # REST controllers
│   │       ├── service/      # Business logic
│   │       ├── model/        # Entity models
│   │       └── repository/   # Data access layer
│   └── pom.xml
├── src/                      # React frontend
│   ├── components/           # React components
│   ├── services/             # API services
│   ├── styles/               # CSS files
│   └── App.jsx
├── index.html
└── package.json
```
