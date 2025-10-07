package com.bank.management.controller;

import com.bank.management.model.Transaction;
import com.bank.management.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {
    
    @Autowired
    private TransactionService transactionService;
    
    @PostMapping("/deposit")
    public ResponseEntity<Transaction> deposit(@RequestBody Map<String, Object> request) {
        String accountNumber = (String) request.get("accountNumber");
        Double amount = Double.valueOf(request.get("amount").toString());
        String description = (String) request.getOrDefault("description", "");
        
        return ResponseEntity.ok(transactionService.deposit(accountNumber, amount, description));
    }
    
    @PostMapping("/withdraw")
    public ResponseEntity<Transaction> withdraw(@RequestBody Map<String, Object> request) {
        String accountNumber = (String) request.get("accountNumber");
        Double amount = Double.valueOf(request.get("amount").toString());
        String description = (String) request.getOrDefault("description", "");
        
        return ResponseEntity.ok(transactionService.withdraw(accountNumber, amount, description));
    }
    
    @PostMapping("/transfer")
    public ResponseEntity<Transaction> transfer(@RequestBody Map<String, Object> request) {
        String fromAccount = (String) request.get("fromAccount");
        String toAccount = (String) request.get("toAccount");
        Double amount = Double.valueOf(request.get("amount").toString());
        String description = (String) request.getOrDefault("description", "");
        
        return ResponseEntity.ok(transactionService.transfer(fromAccount, toAccount, amount, description));
    }
    
    @GetMapping("/{accountNumber}")
    public ResponseEntity<List<Transaction>> getTransactions(@PathVariable String accountNumber) {
        return ResponseEntity.ok(transactionService.getTransactionsByAccount(accountNumber));
    }
}
