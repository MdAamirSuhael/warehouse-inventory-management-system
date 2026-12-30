package com.warehouse.inventory.service;

import com.warehouse.inventory.entity.StockBalance;
import com.warehouse.inventory.repository.StockBalanceRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StockBalanceService {

    private final StockBalanceRepository repository;

    public StockBalanceService(StockBalanceRepository repository) {
        this.repository = repository;
    }

    // Increase stock when goods are received
    @Transactional
    public StockBalance increaseStock(Long itemId, Long warehouseId,
                                      Integer quantity) {

        validateQuantity(quantity);

        StockBalance balance = repository
                .findByItemIdAndWarehouseId(itemId, warehouseId)
                .orElseGet(() -> {
                    StockBalance newBalance = new StockBalance();
                    newBalance.setItem(
                            new com.warehouse.inventory.entity.Item()
                    );
                    newBalance.getItem().setId(itemId);

                    newBalance.setWarehouse(
                            new com.warehouse.inventory.entity.Warehouse()
                    );
                    newBalance.getWarehouse().setId(warehouseId);

                    newBalance.setQuantity(0);
                    return newBalance;
                });

        balance.setQuantity(balance.getQuantity() + quantity);

        return repository.save(balance);
    }

    // Decrease stock when goods are issued
    @Transactional
    public StockBalance decreaseStock(Long itemId, Long warehouseId,
                                      Integer quantity) {

        validateQuantity(quantity);

        StockBalance balance = repository
                .findByItemIdAndWarehouseId(itemId, warehouseId)
                .orElseThrow(() ->
                        new RuntimeException("Stock record not found"));

        if (balance.getQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock available");
        }

        balance.setQuantity(balance.getQuantity() - quantity);

        return repository.save(balance);
    }

    // Transfer stock between warehouses
    @Transactional
    public void transferStock(Long itemId, Long sourceWarehouseId,
                              Long destinationWarehouseId,
                              Integer quantity) {

        validateQuantity(quantity);

        if (sourceWarehouseId.equals(destinationWarehouseId)) {
            throw new RuntimeException(
                    "Source and destination warehouses must be different");
        }

        decreaseStock(itemId, sourceWarehouseId, quantity);

        increaseStock(itemId, destinationWarehouseId, quantity);
    }

    private void validateQuantity(Integer quantity) {
        if (quantity == null || quantity <= 0) {
            throw new RuntimeException(
                    "Quantity must be greater than zero");
        }
    }
}