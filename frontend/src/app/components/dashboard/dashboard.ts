import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  totalItems = 0;
  totalWarehouses = 0;
  totalReceipts = 0;
  totalIssues = 0;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.http.get<any[]>('http://localhost:8080/api/items')
      .subscribe({
        next: data => {
          this.totalItems = data.length;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading items:', error)
      });

    this.http.get<any[]>('http://localhost:8080/api/warehouses')
      .subscribe({
        next: data => {
          this.totalWarehouses = data.length;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading warehouses:', error)
      });

    this.http.get<any[]>('http://localhost:8080/api/receipts')
      .subscribe({
        next: data => {
          this.totalReceipts = data.length;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading receipts:', error)
      });

    this.http.get<any[]>('http://localhost:8080/api/issues')
      .subscribe({
        next: data => {
          this.totalIssues = data.length;
          this.cdr.markForCheck();
        },
        error: error => console.error('Error loading issues:', error)
      });
  }
}