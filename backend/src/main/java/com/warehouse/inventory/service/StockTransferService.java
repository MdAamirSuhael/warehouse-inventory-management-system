package com.warehouse.inventory.service;

import com.warehouse.inventory.entity.StockTransfer;
import com.warehouse.inventory.repository.StockTransferRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StockTransferService {

    private final StockTransferRepository repository;
    private final StockBalanceService balanceService;

    public StockTransferService(
            StockTransferRepository repository,
            StockBalanceService balanceService) {
        this.repository = repository;
        this.balanceService = balanceService;
    }

    public List<StockTransfer> getAll() {
        return repository.findAll();
    }

    public StockTransfer getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Transfer not found"));
    }

    @Transactional
    public StockTransfer create(StockTransfer transfer) {

        balanceService.transferStock(
                transfer.getItem().getId(),
                transfer.getSourceWarehouse().getId(),
                transfer.getDestinationWarehouse().getId(),
                transfer.getQuantity()
        );

        return repository.save(transfer);
    }

    @Transactional
    public StockTransfer update(Long id, StockTransfer transfer) {
        StockTransfer existing = getById(id);

        // Reverse the previous transfer
        balanceService.transferStock(
                existing.getItem().getId(),
                existing.getDestinationWarehouse().getId(),
                existing.getSourceWarehouse().getId(),
                existing.getQuantity()
        );

        // Apply the updated transfer
        balanceService.transferStock(
                transfer.getItem().getId(),
                transfer.getSourceWarehouse().getId(),
                transfer.getDestinationWarehouse().getId(),
                transfer.getQuantity()
        );

        existing.setItem(transfer.getItem());
        existing.setSourceWarehouse(transfer.getSourceWarehouse());
        existing.setDestinationWarehouse(transfer.getDestinationWarehouse());
        existing.setQuantity(transfer.getQuantity());
        existing.setTransferDate(transfer.getTransferDate());

        return repository.save(existing);
    }

    @Transactional
    public void delete(Long id) {
        StockTransfer transfer = getById(id);

        // Reverse the transfer
        balanceService.transferStock(
                transfer.getItem().getId(),
                transfer.getDestinationWarehouse().getId(),
                transfer.getSourceWarehouse().getId(),
                transfer.getQuantity()
        );

        repository.delete(transfer);
    }
}