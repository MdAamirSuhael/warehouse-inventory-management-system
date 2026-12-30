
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
}

interface StockTransfer {
  id?: number;
  item: {
    id: number;
    itemName?: string;
    itemCode?: string;
  };
  sourceWarehouse: {
    id: number;
    warehouseName?: string;
  };
  destinationWarehouse: {
    id: number;
    warehouseName?: string;
  };
  quantity: number;
  transferDate: string;
}

@Component({
  selector: 'app-stock-transfers',
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-transfers.html',
  styleUrl: './stock-transfers.css'
})
export class StockTransfers implements OnInit {

  private apiUrl = 'http://localhost:8080/api/transfers';

  items: Item[] = [];
  warehouses: Warehouse[] = [];
  transfers: StockTransfer[] = [];

  newTransfer: StockTransfer = this.emptyTransfer();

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
    this.loadTransfers();
  }

  emptyTransfer(): StockTransfer {
    return {
      item: { id: 0 },
      sourceWarehouse: { id: 0 },
      destinationWarehouse: { id: 0 },
      quantity: 1,
      transferDate: new Date().toLocaleDateString('en-CA')
    };
  }

  loadItems(): void {
    this.http.get<Item[]>('http://localhost:8080/api/items')
      .subscribe({
        next: data => {
          this.items = data;
          this.cdr.markForCheck();
        },
        error: error => console.error(error)
      });
  }

  loadWarehouses(): void {
    this.http.get<Warehouse[]>('http://localhost:8080/api/warehouses')
      .subscribe({
        next: data => {
          this.warehouses = data;
          this.cdr.markForCheck();
        },
        error: error => console.error(error)
      });
  }

  loadTransfers(): void {
    this.http.get<StockTransfer[]>(this.apiUrl)
      .subscribe({
        next: data => {
          this.transfers = data;
          this.cdr.markForCheck();
        },
        error: error => console.error(error)
      });
  }

  openAddForm(): void {
    this.newTransfer = this.emptyTransfer();
    this.editMode = false;
    this.editingId = null;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  openEditForm(transfer: StockTransfer): void {
    this.newTransfer = {
      item: { id: transfer.item.id },
      sourceWarehouse: { id: transfer.sourceWarehouse.id },
      destinationWarehouse: { id: transfer.destinationWarehouse.id },
      quantity: transfer.quantity,
      transferDate: transfer.transferDate
    };

    this.editMode = true;
    this.editingId = transfer.id!;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  saveTransfer(): void {
    if (this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;

    const request = this.editMode && this.editingId !== null
      ? this.http.put(`${this.apiUrl}/${this.editingId}`, this.newTransfer)
      : this.http.post(this.apiUrl, this.newTransfer);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.loadTransfers();
        this.cdr.markForCheck();
      },
      error: error => {
        console.error('Error saving transfer:', error);

        this.saveError =
          error.error?.message ||
          error.error?.error ||
          'Unable to save transfer. Check stock and warehouse details.';

        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  deleteTransfer(id: number): void {
    if (this.isDeleting) {
      return;
    }

    if (confirm('Are you sure you want to delete this stock transfer?')) {
      this.isDeleting = true;

      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.isDeleting = false;
          this.loadTransfers();
          this.cdr.markForCheck();
        },
        error: error => {
          console.error('Error deleting transfer:', error);
          this.isDeleting = false;
          this.cdr.markForCheck();
          alert('Unable to delete this stock transfer.');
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
