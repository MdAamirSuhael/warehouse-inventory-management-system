package com.warehouse.inventory.service;

import com.warehouse.inventory.entity.StockIssue;
import com.warehouse.inventory.repository.StockIssueRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StockIssueService {

    private final StockIssueRepository repository;
    private final StockBalanceService balanceService;

    public StockIssueService(
            StockIssueRepository repository,
            StockBalanceService balanceService) {
        this.repository = repository;
        this.balanceService = balanceService;
    }

    public List<StockIssue> getAll() {
        return repository.findAll();
    }

    public StockIssue getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found"));
    }

    @Transactional
    public StockIssue create(StockIssue issue) {
        StockBalanceService service = balanceService;

        service.decreaseStock(
                issue.getItem().getId(),
                issue.getWarehouse().getId(),
                issue.getQuantity()
        );

        return repository.save(issue);
    }

    @Transactional
    public StockIssue update(Long id, StockIssue issue) {
        StockIssue existing = getById(id);

        balanceService.increaseStock(
                existing.getItem().getId(),
                existing.getWarehouse().getId(),
                existing.getQuantity()
        );

        balanceService.decreaseStock(
                issue.getItem().getId(),
                issue.getWarehouse().getId(),
                issue.getQuantity()
        );

        existing.setItem(issue.getItem());
        existing.setWarehouse(issue.getWarehouse());
        existing.setQuantity(issue.getQuantity());
        existing.setIssueDate(issue.getIssueDate());
        existing.setIssuedTo(issue.getIssuedTo());

        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        StockIssue issue = getById(id);

        balanceService.increaseStock(
                issue.getItem().getId(),
                issue.getWarehouse().getId(),
                issue.getQuantity()
        );

        repository.delete(issue);
    }
}