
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

interface StockIssue {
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
  issueDate: string;
  issuedTo: string;
}

@Component({
  selector: 'app-stock-issues',
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-issues.html',
  styleUrl: './stock-issues.css'
})
export class StockIssues implements OnInit {

  private apiUrl = 'http://localhost:8080/api/issues';

  items: Item[] = [];
  warehouses: Warehouse[] = [];
  issues: StockIssue[] = [];

  newIssue: StockIssue = this.emptyIssue();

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
    this.loadIssues();
  }

  emptyIssue(): StockIssue {
    return {
      item: { id: 0 },
      warehouse: { id: 0 },
      quantity: 1,
      issueDate: new Date().toLocaleDateString('en-CA'),
      issuedTo: ''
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

  loadIssues(): void {
    this.http.get<StockIssue[]>(this.apiUrl)
      .subscribe({
        next: data => {
          this.issues = data;
          this.cdr.markForCheck();
        },
        error: error => console.error(error)
      });
  }

  openAddForm(): void {
    this.newIssue = this.emptyIssue();
    this.editMode = false;
    this.editingId = null;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  openEditForm(issue: StockIssue): void {
    this.newIssue = {
      item: { id: issue.item.id },
      warehouse: { id: issue.warehouse.id },
      quantity: issue.quantity,
      issueDate: issue.issueDate,
      issuedTo: issue.issuedTo
    };

    this.editMode = true;
    this.editingId = issue.id!;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  saveIssue(): void {
    if (this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;

    const request = this.editMode && this.editingId !== null
      ? this.http.put(`${this.apiUrl}/${this.editingId}`, this.newIssue)
      : this.http.post(this.apiUrl, this.newIssue);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.loadIssues();
        this.cdr.markForCheck();
      },
      error: error => {
        console.error('Error saving issue:', error);
        this.saveError =
          error.error?.message ||
          error.error?.error ||
          'Unable to save issue. Check available stock and details.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  deleteIssue(id: number): void {
    if (this.isDeleting) {
      return;
    }

    if (confirm('Are you sure you want to delete this stock issue?')) {
      this.isDeleting = true;

      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.isDeleting = false;
          this.loadIssues();
          this.cdr.markForCheck();
        },
        error: error => {
          console.error('Error deleting issue:', error);
          this.isDeleting = false;
          this.cdr.markForCheck();
          alert('Unable to delete this stock issue.');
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
