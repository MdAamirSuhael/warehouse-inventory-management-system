package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.StockIssue;
import com.warehouse.inventory.service.StockIssueService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "http://localhost:4200")
public class StockIssueController {

    private final StockIssueService service;

    public StockIssueController(StockIssueService service) {
        this.service = service;
    }

    @GetMapping
    public List<StockIssue> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public StockIssue getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PostMapping
    public StockIssue create(@Valid @RequestBody StockIssue issue) {
        return service.create(issue);
    }

    @PutMapping("/{id}")
    public StockIssue update(@PathVariable Long id,
                             @Valid @RequestBody StockIssue issue) {
        return service.update(id, issue);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}