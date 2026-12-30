
package com.warehouse.inventory.service;

import com.warehouse.inventory.entity.Item;
import com.warehouse.inventory.repository.ItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }

    public Item getItemById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Item not found"));
    }

    public Item createItem(Item item) {
        return itemRepository.save(item);
    }

    @Transactional
    public Item updateItem(Long id, Item item) {
        Item existing = getItemById(id);

        existing.setItemCode(item.getItemCode());
        existing.setItemName(item.getItemName());
        existing.setCategory(item.getCategory());
        existing.setUnit(item.getUnit());
        existing.setReorderLevel(item.getReorderLevel());
        existing.setActive(item.getActive());

        return itemRepository.save(existing);
    }

    @Transactional
    public void deleteItem(Long id) {
        Item existing = getItemById(id);

        existing.setActive(false);

        itemRepository.save(existing);
    }
}
