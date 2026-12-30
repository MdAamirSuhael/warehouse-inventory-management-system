package com.warehouse.inventory.controller;

import com.warehouse.inventory.entity.Item;
import com.warehouse.inventory.service.ItemService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:4200")
public class ItemController {

    private final ItemService service;

    public ItemController(ItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<Item> getAll() {
        return service.getAllItems();
    }

    @GetMapping("/{id}")
    public Item getById(@PathVariable Long id) {
        return service.getItemById(id);
    }

    @PostMapping
    public Item create(@Valid @RequestBody Item item) {
        return service.createItem(item);
    }

    @PutMapping("/{id}")
    public Item update(@PathVariable Long id,
                       @Valid @RequestBody Item item) {
        return service.updateItem(id, item);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteItem(id);
    }
}