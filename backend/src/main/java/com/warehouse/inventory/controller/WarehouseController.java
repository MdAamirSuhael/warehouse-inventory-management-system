package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.Warehouse;
import com.warehouse.inventory.service.WarehouseService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/warehouses")
@CrossOrigin(origins = "http://localhost:4200")
public class WarehouseController {

    private final WarehouseService service;

    public WarehouseController(WarehouseService service) {
        this.service = service;
    }

    @GetMapping
    public List<Warehouse> getAll() {
        return service.getAllWarehouses();
    }

    @GetMapping("/{id}")
    public Warehouse getById(@PathVariable Long id) {
        return service.getWarehouseById(id);
    }

    @PostMapping
    public Warehouse create(@Valid @RequestBody Warehouse warehouse) {
        return service.createWarehouse(warehouse);
    }

    @PutMapping("/{id}")
    public Warehouse update(@PathVariable Long id,
                            @Valid @RequestBody Warehouse warehouse) {
        return service.updateWarehouse(id, warehouse);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteWarehouse(id);
    }
}