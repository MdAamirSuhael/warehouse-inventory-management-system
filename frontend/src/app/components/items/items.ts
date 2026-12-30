import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Item, ItemService } from '../../services/item.service';

@Component({
  selector: 'app-items',
  imports: [CommonModule, FormsModule],
  templateUrl: './items.html',
  styleUrl: './items.css'
})
export class Items implements OnInit {

  items: Item[] = [];
  newItem: Item = this.emptyItem();

  showForm = false;
  editMode = false;
  editingId: number | null = null;

  isSaving = false;
  isDeleting = false;
  saveError = '';

  constructor(
    private itemService: ItemService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  emptyItem(): Item {
    return {
      itemCode: '',
      itemName: '',
      category: '',
      unit: '',
      reorderLevel: 0,
      active: true
    };
  }

  loadItems(): void {
    this.itemService.getAllItems().subscribe({
      next: (data) => {
        this.items = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading items:', error);
      }
    });
  }

  openAddForm(): void {
    this.newItem = this.emptyItem();
    this.editMode = false;
    this.editingId = null;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  openEditForm(item: Item): void {
    this.newItem = { ...item };
    this.editMode = true;
    this.editingId = item.id!;
    this.saveError = '';
    this.isSaving = false;
    this.showForm = true;
    this.cdr.detectChanges();
  }

  saveItem(): void {
    if (this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;

    const request = this.editMode && this.editingId !== null
      ? this.itemService.updateItem(this.editingId, this.newItem)
      : this.itemService.createItem(this.newItem);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showForm = false;
        this.loadItems();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error saving item:', error);
        this.saveError =
          error.error?.error ||
          error.error?.message ||
          'Unable to save item. Please try again.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  deleteItem(id: number): void {
    if (this.isDeleting) {
      return;
    }

    if (confirm('Are you sure you want to delete this item?')) {
      this.isDeleting = true;

      this.itemService.deleteItem(id).subscribe({
        next: () => {
          this.isDeleting = false;
          this.loadItems();
          this.cdr.markForCheck();
        },
        error: (error) => {
          console.error('Error deleting item:', error);
          this.isDeleting = false;
          this.cdr.markForCheck();
          alert('Unable to delete item. Check the backend error.');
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