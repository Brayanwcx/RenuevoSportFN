import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  brands: any[] = [];
  loading = true;
  search = '';
  errorMsg = '';

  // View state: 'list' | 'form'
  view: 'list' | 'form' = 'list';
  editMode = false;
  saving = false;
  form: any = {};

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
    this.api.getCategories().subscribe({ next: (d) => (this.categories = d) });
    this.api.getBrands().subscribe({ next: (d) => (this.brands = d) });
  }

  load(): void {
    this.loading = true;
    this.api.getProducts().subscribe({
      next: (d) => { this.products = d; this.loading = false; },
      error: () => (this.loading = false),
    });
  }

  onSearch(): void {
    if (this.search.trim()) {
      this.api.searchProducts(this.search).subscribe({ next: (d) => (this.products = d) });
    } else {
      this.load();
    }
  }

  openCreate(): void {
    this.editMode = false;
    this.errorMsg = '';
    this.form = { stock: 0, minStock: 5, isActive: true, salePrice: 0, purchasePrice: 0 };
    this.view = 'form';
  }

  openEdit(p: any): void {
    this.editMode = true;
    this.errorMsg = '';
    this.form = { ...p, categoryId: p.category?.id, brandId: p.brand?.id };
    this.view = 'form';
  }

  cancel(): void {
    this.view = 'list';
  }

  save(): void {
    if (this.saving) return;
    this.errorMsg = '';
    if (!this.form.name || !this.form.salePrice) {
      this.errorMsg = 'Por favor completa los campos obligatorios: Nombre y Precio de Venta.';
      return;
    }
    this.saving = true;

    // Build the payload, auto-filling required backend fields
    const data: any = { ...this.form };

    // Auto-generate SKU if not present
    if (!data.sku) {
      const base = (data.barcode || data.name || 'PROD').toString()
        .replace(/\s+/g, '-').toUpperCase().substring(0, 20);
      data.sku = `${base}-${Date.now().toString().slice(-5)}`;
    }

    // Default purchasePrice to 0
    if (data.purchasePrice == null) {
      data.purchasePrice = 0;
    }

    // Remove brandId if not selected (avoid integer validation error)
    if (!data.brandId) {
      delete data.brandId;
    }

    // Remove categoryId if not selected
    if (!data.categoryId) {
      delete data.categoryId;
    }

    const obs = this.editMode
      ? this.api.updateProduct(data.id, data)
      : this.api.createProduct(data);
    obs.subscribe({
      next: () => { this.saving = false; this.view = 'list'; this.load(); },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.message || 'Ocurrió un error al guardar el producto.';
      },
    });
  }

  delete(id: number): void {
    if (confirm('¿Eliminar este producto?')) {
      this.api.deleteProduct(id).subscribe({ next: () => this.load() });
    }
  }

  generateBarcode(): void {
    this.form.barcode = Math.floor(Math.random() * 9e12 + 1e12).toString();
  }

  stockClass(stock: number, min: number = 5): string {
    if (stock === 0) return 'stock-pill zero';
    if (stock <= min) return 'stock-pill low';
    return 'stock-pill ok';
  }

  formatCurrency(v: number): string {
    return '$' + (v || 0).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}
