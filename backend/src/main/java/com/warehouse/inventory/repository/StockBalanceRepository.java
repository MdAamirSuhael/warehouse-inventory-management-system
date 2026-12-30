package com.warehouse.inventory.repository;

import com.warehouse.inventory.entity.StockBalance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StockBalanceRepository
        extends JpaRepository<StockBalance, Long> {

    Optional<StockBalance> findByItemIdAndWarehouseId(
            Long itemId, Long warehouseId
    );
}