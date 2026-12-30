package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.StockBalance;
import com.warehouse.inventory.repository.StockBalanceRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "http://localhost:4200")
public class StockBalanceController {

    private final StockBalanceRepository repository;

    public StockBalanceController(StockBalanceRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<StockBalance> getAllStock() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public StockBalance getStockById(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Stock record not found"));
    }

    @GetMapping("/item/{itemId}/warehouse/{warehouseId}")
    public StockBalance getStock(
            @PathVariable Long itemId,
            @PathVariable Long warehouseId) {

        return repository.findByItemIdAndWarehouseId(itemId, warehouseId)
                .orElseThrow(() ->
                        new RuntimeException("Stock record not found"));
    }
}