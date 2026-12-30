package com.warehouse.inventory.service;

import com.warehouse.inventory.entity.StockReceipt;
import com.warehouse.inventory.repository.StockReceiptRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StockReceiptService {

    private final StockReceiptRepository repository;
    private final StockBalanceService balanceService;

    public StockReceiptService(
            StockReceiptRepository repository,
            StockBalanceService balanceService) {
        this.repository = repository;
        this.balanceService = balanceService;
    }

    public List<StockReceipt> getAll() {
        return repository.findAll();
    }

    public StockReceipt getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Receipt not found"));
    }

    @Transactional
    public StockReceipt create(StockReceipt receipt) {
        StockReceipt saved = repository.save(receipt);

        balanceService.increaseStock(
                receipt.getItem().getId(),
                receipt.getWarehouse().getId(),
                receipt.getQuantity()
        );

        return saved;
    }

    @Transactional
    public StockReceipt update(Long id, StockReceipt receipt) {
        StockReceipt existing = getById(id);

        balanceService.decreaseStock(
                existing.getItem().getId(),
                existing.getWarehouse().getId(),
                existing.getQuantity()
        );

        existing.setItem(receipt.getItem());
        existing.setWarehouse(receipt.getWarehouse());
        existing.setQuantity(receipt.getQuantity());
        existing.setReceiptDate(receipt.getReceiptDate());
        existing.setSupplier(receipt.getSupplier());

        balanceService.increaseStock(
                receipt.getItem().getId(),
                receipt.getWarehouse().getId(),
                receipt.getQuantity()
        );

        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        StockReceipt receipt = getById(id);

        balanceService.decreaseStock(
                receipt.getItem().getId(),
                receipt.getWarehouse().getId(),
                receipt.getQuantity()
        );

        repository.delete(receipt);
    }
}