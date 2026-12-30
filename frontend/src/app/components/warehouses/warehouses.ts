
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Warehouse {
  id?: number;
  warehouseName: string;
  location: string;
  active: boolean;
}

@Component({
  selector: 'app-warehouses',
  imports: [CommonModule, FormsModule],
  templateUrl: './warehouses.html',
  styleUrl: './warehouses.css'
})
export class Warehouses implements OnInit {

  private apiUrl = 'http://localhost:8080/api/warehouses';

  warehouses: Warehouse[] = [];

  newWarehouse: Warehouse = this.emptyWarehouse();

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
    this.loadWarehouses();
  }

  emptyWarehouse(): Warehouse {
    return {
      warehouseName: '',
      location: '',
      active: true
    };
  }

  loadWarehouses(): void {
    this.http.get<Warehouse[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.warehouses = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading warehouses:', error);
      }
    });
  }

  openAddForm(): void {
    this.newWarehouse = this.emptyWarehouse();
    this.editMode = false;
    this.editingId = null;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;

    this.cdr.detectChanges();
  }

  openEditForm(warehouse: Warehouse): void {
    this.newWarehouse = { ...warehouse };
    this.editMode = true;
    this.editingId = warehouse.id!;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;

    this.cdr.detectChanges();
  }

  saveWarehouse(): void {

    if (this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;

    const request = this.editMode && this.editingId !== null
      ? this.http.put(
          `${this.apiUrl}/${this.editingId}`,
          this.newWarehouse
        )
      : this.http.post(
          this.apiUrl,
          this.newWarehouse
        );

    request.subscribe({

      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.loadWarehouses();

        this.cdr.markForCheck();
      },

      error: (error) => {
        console.error('Error saving warehouse:', error);

        this.saveError =
          error.error?.error ||
          error.error?.message ||
          'Unable to save warehouse. Please try again.';

        this.isSaving = false;

        this.cdr.markForCheck();
      }

    });
  }

  deleteWarehouse(id: number): void {

    if (this.isDeleting) {
      return;
    }

    if (confirm('Are you sure you want to delete this warehouse?')) {

      this.isDeleting = true;

      this.http.delete(`${this.apiUrl}/${id}`).subscribe({

        next: () => {
          this.isDeleting = false;
          this.loadWarehouses();

          this.cdr.markForCheck();
        },

        error: (error) => {
          console.error('Error deleting warehouse:', error);

          this.isDeleting = false;

          this.cdr.markForCheck();

          alert(
            'Unable to delete warehouse. Check whether it is being used by stock records.'
          );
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
