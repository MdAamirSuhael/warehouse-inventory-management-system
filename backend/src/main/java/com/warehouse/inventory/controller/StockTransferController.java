package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.StockTransfer;
import com.warehouse.inventory.service.StockTransferService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transfers")
@CrossOrigin(origins = "http://localhost:4200")
public class StockTransferController {

    private final StockTransferService service;

    public StockTransferController(StockTransferService service) {
        this.service = service;
    }

    @GetMapping
    public List<StockTransfer> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public StockTransfer getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public StockTransfer create(@Valid @RequestBody StockTransfer transfer) {
        return service.create(transfer);
    }

    @PutMapping("/{id}")
    public StockTransfer update(@PathVariable Long id,
                                @Valid @RequestBody StockTransfer transfer) {
        return service.update(id, transfer);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}