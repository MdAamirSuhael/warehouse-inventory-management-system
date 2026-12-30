package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.StockReceipt;
import com.warehouse.inventory.service.StockReceiptService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/receipts")
@CrossOrigin(origins = "http://localhost:4200")
public class StockReceiptController {

    private final StockReceiptService service;

    public StockReceiptController(StockReceiptService service) {
        this.service = service;
    }

    @GetMapping
    public List<StockReceipt> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public StockReceipt getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public StockReceipt create(@Valid @RequestBody StockReceipt receipt) {
        return service.create(receipt);
    }

    @PutMapping("/{id}")
    public StockReceipt update(@PathVariable Long id,
                               @Valid @RequestBody StockReceipt receipt) {
        return service.update(id, receipt);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}