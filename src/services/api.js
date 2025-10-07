const API_URL = 'http://localhost:8080/api';

export const accountService = {
  async createAccount(accountData) {
    const response = await fetch(`${API_URL}/accounts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(accountData)
    });
    return response.json();
  },

  async getAllAccounts() {
    const response = await fetch(`${API_URL}/accounts`);
    return response.json();
  },

  async getAccount(accountNumber) {
    const response = await fetch(`${API_URL}/accounts/${accountNumber}`);
    return response.json();
  },

  async updateAccount(accountNumber, accountData) {
    const response = await fetch(`${API_URL}/accounts/${accountNumber}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(accountData)
    });
    return response.json();
  },

  async deleteAccount(accountNumber) {
    await fetch(`${API_URL}/accounts/${accountNumber}`, {
      method: 'DELETE'
    });
  }
};

export const transactionService = {
  async deposit(accountNumber, amount, description) {
    const response = await fetch(`${API_URL}/transactions/deposit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountNumber, amount, description })
    });
    return response.json();
  },

  async withdraw(accountNumber, amount, description) {
    const response = await fetch(`${API_URL}/transactions/withdraw`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountNumber, amount, description })
    });
    return response.json();
  },

  async transfer(fromAccount, toAccount, amount, description) {
    const response = await fetch(`${API_URL}/transactions/transfer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fromAccount, toAccount, amount, description })
    });
    return response.json();
  },

  async getTransactions(accountNumber) {
    const response = await fetch(`${API_URL}/transactions/${accountNumber}`);
    return response.json();
  }
};
