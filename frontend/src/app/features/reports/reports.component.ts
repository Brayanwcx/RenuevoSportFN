import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
})
export class ReportsComponent implements OnInit {
  dateFrom = '';
  dateTo   = '';
  loading  = false;

  totalSales    = 0;
  totalRevenue  = 0;
  sales: any[]  = [];

  constructor(private api: ApiService) {}

  ngOnInit(): void {}

  filter(): void {
    this.loading = true;
    // Try to get invoices filtered by date
    this.api.getInvoices().subscribe({
      next: (all: any[]) => {
        let filtered = all.filter((i: any) => i.status !== 'cancelled');
        if (this.dateFrom) {
          const from = new Date(this.dateFrom);
          filtered = filtered.filter((i: any) => new Date(i.createdAt) >= from);
        }
        if (this.dateTo) {
          const to = new Date(this.dateTo);
          to.setHours(23, 59, 59);
          filtered = filtered.filter((i: any) => new Date(i.createdAt) <= to);
        }
        this.sales       = filtered;
        this.totalSales   = filtered.length;
        this.totalRevenue = filtered.reduce((s: number, i: any) => s + (i.total || 0), 0);
        this.loading = false;
      },
      error: () => { this.loading = false; },
    });
  }

  clear(): void {
    this.dateFrom    = '';
    this.dateTo      = '';
    this.sales       = [];
    this.totalSales   = 0;
    this.totalRevenue = 0;
  }

  totalArticulos(sale: any): number {
    return (sale.details || []).reduce((s: number, d: any) => s + (d.quantity || 0), 0);
  }

  formatCurrency(v: number): string {
    return '$' + (v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  formatDate(d: string): string {
    if (!d) return '—';
    return new Date(d).toLocaleString('es-CO', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  }
}
