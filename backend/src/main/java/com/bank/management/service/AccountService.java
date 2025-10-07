package com.bank.management.service;

import com.bank.management.model.Account;
import com.bank.management.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Random;

@Service
public class AccountService {
    
    @Autowired
    private AccountRepository accountRepository;
    
    public Account createAccount(Account account) {
        account.setAccountNumber(generateAccountNumber());
        return accountRepository.save(account);
    }
    
    public List<Account> getAllAccounts() {
        return accountRepository.findAll();
    }
    
    public Account getAccountByNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }
    
    public Account updateAccount(String accountNumber, Account accountDetails) {
        Account account = getAccountByNumber(accountNumber);
        account.setAccountHolderName(accountDetails.getAccountHolderName());
        account.setEmail(accountDetails.getEmail());
        account.setPhone(accountDetails.getPhone());
        return accountRepository.save(account);
    }
    
    public void deleteAccount(String accountNumber) {
        Account account = getAccountByNumber(accountNumber);
        accountRepository.delete(account);
    }
    
    private String generateAccountNumber() {
        Random random = new Random();
        String accountNumber;
        do {
            long number = Math.abs(random.nextLong() % 1000000000000L);
            accountNumber = String.format("%012d", number);
        } while (accountRepository.existsByAccountNumber(accountNumber));
        return accountNumber;
    }
}
