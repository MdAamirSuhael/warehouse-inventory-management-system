
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Item {
  id: number;
  itemCode: string;
  itemName: string;
}

interface Warehouse {
  id: number;
  warehouseName: string;
  location: string;
}

interface StockReceipt {
  id?: number;
  item: {
    id: number;
    itemName?: string;
    itemCode?: string;
  };
  warehouse: {
    id: number;
    warehouseName?: string;
    location?: string;
  };
  quantity: number;
  receiptDate: string;
  supplier: string;
}

@Component({
  selector: 'app-stock-receipts',
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-receipts.html',
  styleUrl: './stock-receipts.css'
})
export class StockReceipts implements OnInit {

  private apiUrl = 'http://localhost:8080/api/receipts';

  items: Item[] = [];
  warehouses: Warehouse[] = [];
  receipts: StockReceipt[] = [];

  newReceipt: StockReceipt = this.emptyReceipt();

  showForm = false;
  editMode = false;
  editingId: number | null = null;

  isSaving = false;
  isDeleting = false;
  saveError = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadItems();
    this.loadWarehouses();
    this.loadReceipts();
  }

  emptyReceipt(): StockReceipt {
    return {
      item: { id: 0 },
      warehouse: { id: 0 },
      quantity: 1,
      receiptDate: new Date().toLocaleDateString('en-CA'),
      supplier: ''
    };
  }

  loadItems(): void {
    this.http.get<Item[]>('http://localhost:8080/api/items')
      .subscribe({
        next: data => {
          this.items = data;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading items:', error)
      });
  }

  loadWarehouses(): void {
    this.http.get<Warehouse[]>('http://localhost:8080/api/warehouses')
      .subscribe({
        next: data => {
          this.warehouses = data;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading warehouses:', error)
      });
  }

  loadReceipts(): void {
    this.http.get<StockReceipt[]>(this.apiUrl)
      .subscribe({
        next: data => {
          this.receipts = data;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading receipts:', error)
      });
  }

  openAddForm(): void {
    this.newReceipt = this.emptyReceipt();
    this.editMode = false;
    this.editingId = null;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;

    this.cdr.detectChanges();
  }

  openEditForm(receipt: StockReceipt): void {
    this.newReceipt = {
      item: { id: receipt.item.id },
      warehouse: { id: receipt.warehouse.id },
      quantity: receipt.quantity,
      receiptDate: receipt.receiptDate,
      supplier: receipt.supplier
    };

    this.editMode = true;
    this.editingId = receipt.id!;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;

    this.cdr.detectChanges();
  }

  saveReceipt(): void {

    if (this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;

    const request = this.editMode && this.editingId !== null
      ? this.http.put(
          `${this.apiUrl}/${this.editingId}`,
          this.newReceipt
        )
      : this.http.post(
          this.apiUrl,
          this.newReceipt
        );

    request.subscribe({

      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.loadReceipts();
        this.cdr.markForCheck();
      },

      error: error => {
        console.error('Error saving receipt:', error);

        this.saveError =
          error.error?.message ||
          error.error?.error ||
          'Unable to save receipt. Please check the details and available stock.';

        this.isSaving = false;
        this.cdr.markForCheck();
      }

    });
  }

  deleteReceipt(id: number): void {

    if (this.isDeleting) {
      return;
    }

    if (confirm('Are you sure you want to delete this stock receipt?')) {

      this.isDeleting = true;

      this.http.delete(`${this.apiUrl}/${id}`).subscribe({

        next: () => {
          this.isDeleting = false;
          this.loadReceipts();
          this.cdr.markForCheck();
        },

        error: error => {
          console.error('Error deleting receipt:', error);

          this.isDeleting = false;
          this.cdr.markForCheck();

          alert('Unable to delete this receipt.');
        }

      });
    }
  }

  cancelForm(): void {
    if (!this.isSaving) {
      this.showForm = false;
      this.saveError = '';
      this.cdr.detectChanges();
    }
  }
}
