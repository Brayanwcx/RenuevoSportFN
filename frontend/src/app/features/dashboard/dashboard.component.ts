import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  stats: any = null;
  topProducts: any[] = [];
  recentInvoices: any[] = [];
  lowStock: any[] = [];
  loading = true;

  // Chart Properties
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Ventas ($)',
        fill: true,
        tension: 0.4,
        borderColor: '#4f46e5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        pointBackgroundColor: '#4f46e5',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#4f46e5',
      }
    ]
  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(17, 24, 39, 0.9)',
        titleFont: { size: 13, family: "'Inter', sans-serif" },
        bodyFont: { size: 14, family: "'Inter', sans-serif" },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: (context) => {
            let label = context.dataset.label || '';
            if (label) label += ': ';
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(context.parsed.y);
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#6b7280' }
      },
      y: {
        border: { display: false, dash: [4, 4] },
        grid: { color: '#f3f4f6', tickLength: 0 },
        ticks: {
          font: { family: "'Inter', sans-serif", size: 12 },
          color: '#6b7280',
          callback: (value) => {
            return '$' + Number(value).toLocaleString('es-CO', { notation: "compact", compactDisplay: "short" });
          }
        }
      }
    }
  };
  public lineChartLegend = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadData();
    this.loadChartData();
  }

  loadData(): void {
    this.api.getStats().subscribe({
      next: (data) => { this.stats = data; this.loading = false; },
      error: () => { this.loading = false; },
    });
    this.api.getTopProducts().subscribe({ next: (data) => (this.topProducts = data) });
    this.api.getRecentInvoices().subscribe({ next: (data) => (this.recentInvoices = data) });
    this.api.getLowStock().subscribe({ next: (data) => (this.lowStock = data) });
  }

  loadChartData(): void {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 6); // Last 7 days

    const startStr = start.toISOString().split('T')[0];
    const endStr = end.toISOString().split('T')[0];

    this.api.getSalesReport(startStr, endStr).subscribe({
      next: (data) => {
        // Create an array of the last 7 dates
        const dates: string[] = [];
        const dateValues: number[] = [];
        const formatter = new Intl.DateTimeFormat('es-CO', { weekday: 'short', day: 'numeric' });
        
        for (let i = 6; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          const ymd = d.toISOString().split('T')[0];
          dates.push(ymd);
          dateValues.push(0);
        }

        // Fill in the data
        data.forEach((d: any) => {
          // ensure the date string format matches
          const rawDateStr = new Date(d.date).toISOString().split('T')[0];
          const idx = dates.indexOf(rawDateStr);
          if (idx !== -1) {
            dateValues[idx] = parseFloat(d.totalSales);
          }
        });

        // Format labels
        const formattedLabels = dates.map(dStr => {
          const date = new Date(dStr + 'T12:00:00Z');
          let label = formatter.format(date);
          return label.charAt(0).toUpperCase() + label.slice(1);
        });

        this.lineChartData = {
          labels: formattedLabels,
          datasets: [
            {
              ...this.lineChartData.datasets[0],
              data: dateValues
            }
          ]
        };
      }
    });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(value || 0);
  }
}
