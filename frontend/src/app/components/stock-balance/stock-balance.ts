
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';

interface Item {
  id: number;
  itemName: string;
  itemCode: string;
  active: boolean;
}

interface Warehouse {
  id: number;
  warehouseName: string;
  active: boolean;
}

interface StockBalanceRecord {
  id?: number;
  item: {
    id: number;
    itemName?: string;
    itemCode?: string;
  };
  warehouse: {
    id: number;
    warehouseName?: string;
  };
  quantity: number;
}

@Component({
  selector: 'app-stock-balance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-balance.html',
  styleUrl: './stock-balance.css'
})
export class StockBalance implements OnInit {

  balances: StockBalanceRecord[] = [];
  isLoading = false;
  errorMessage = '';

  private stockUrl = 'http://localhost:8080/api/stock';
  private itemUrl = 'http://localhost:8080/api/items';
  private warehouseUrl = 'http://localhost:8080/api/warehouses';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBalances();
  }

  loadBalances(): void {

    this.isLoading = true;
    this.errorMessage = '';

    forkJoin({
      items: this.http.get<Item[]>(this.itemUrl),
      warehouses: this.http.get<Warehouse[]>(this.warehouseUrl),
      stocks: this.http.get<StockBalanceRecord[]>(this.stockUrl)
    }).subscribe({

      next: (data) => {

        const activeItems = data.items.filter(item => item.active);
        const activeWarehouses = data.warehouses.filter(
          warehouse => warehouse.active
        );

        const stockMap = new Map<string, StockBalanceRecord>();

        data.stocks.forEach(stock => {
          const key = `${stock.item.id}-${stock.warehouse.id}`;
          stockMap.set(key, stock);
        });

        const completeBalances: StockBalanceRecord[] = [];

        activeItems.forEach(item => {

          activeWarehouses.forEach(warehouse => {

            const key = `${item.id}-${warehouse.id}`;
            const existingStock = stockMap.get(key);

            if (existingStock) {

              completeBalances.push(existingStock);

            } else {

              completeBalances.push({
                item: {
                  id: item.id,
                  itemName: item.itemName,
                  itemCode: item.itemCode
                },
                warehouse: {
                  id: warehouse.id,
                  warehouseName: warehouse.warehouseName
                },
                quantity: 0
              });

            }

          });

        });

        this.balances = completeBalances;

        this.isLoading = false;
        this.cdr.markForCheck();
      },

      error: (error) => {

        console.error('Error loading stock balance:', error);

        this.errorMessage =
          'Unable to load stock balance. Please check the backend.';

        this.isLoading = false;
        this.cdr.markForCheck();
      }

    });
  }
}
