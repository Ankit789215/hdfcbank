package com.bank.management.service;

import com.bank.management.model.Account;
import com.bank.management.model.Transaction;
import com.bank.management.repository.AccountRepository;
import com.bank.management.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class TransactionService {
    
    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private AccountRepository accountRepository;
    
    @Transactional
    public Transaction deposit(String accountNumber, Double amount, String description) {
        Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        
        account.setBalance(account.getBalance() + amount);
        accountRepository.save(account);
        
        Transaction transaction = new Transaction();
        transaction.setFromAccount("CASH");
        transaction.setToAccount(accountNumber);
        transaction.setAmount(amount);
        transaction.setType("DEPOSIT");
        transaction.setDescription(description);
        
        return transactionRepository.save(transaction);
    }
    
    @Transactional
    public Transaction withdraw(String accountNumber, Double amount, String description) {
        Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        
        if (account.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }
        
        account.setBalance(account.getBalance() - amount);
        accountRepository.save(account);
        
        Transaction transaction = new Transaction();
        transaction.setFromAccount(accountNumber);
        transaction.setToAccount("CASH");
        transaction.setAmount(amount);
        transaction.setType("WITHDRAWAL");
        transaction.setDescription(description);
        
        return transactionRepository.save(transaction);
    }
    
    @Transactional
    public Transaction transfer(String fromAccount, String toAccount, Double amount, String description) {
        Account from = accountRepository.findByAccountNumber(fromAccount)
                .orElseThrow(() -> new RuntimeException("From account not found"));
        Account to = accountRepository.findByAccountNumber(toAccount)
                .orElseThrow(() -> new RuntimeException("To account not found"));
        
        if (from.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }
        
        from.setBalance(from.getBalance() - amount);
        to.setBalance(to.getBalance() + amount);
        
        accountRepository.save(from);
        accountRepository.save(to);
        
        Transaction transaction = new Transaction();
        transaction.setFromAccount(fromAccount);
        transaction.setToAccount(toAccount);
        transaction.setAmount(amount);
        transaction.setType("TRANSFER");
        transaction.setDescription(description);
        
        return transactionRepository.save(transaction);
    }
    
    public List<Transaction> getTransactionsByAccount(String accountNumber) {
        return transactionRepository.findByFromAccountOrToAccountOrderByTimestampDesc(
                accountNumber, accountNumber);
    }
}
