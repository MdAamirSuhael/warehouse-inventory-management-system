package com.warehouse.inventory.repository;

import com.warehouse.inventory.entity.StockIssue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StockIssueRepository
        extends JpaRepository<StockIssue, Long> {
}