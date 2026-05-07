import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

interface CartItem {
  product: any;
  qty: number;
}

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './invoices.component.html',
  styleUrl: './invoices.component.css',
})
export class InvoicesComponent implements OnInit {
  // Search
  barcode = '';
  searchTerm = '';
  searchResults: any[] = [];
  searchTimeout: any;

  // Cart
  cartItems: CartItem[] = [];
  paymentMethod = 'cash';
  amountReceived: number | null = null;

  // State
  saving = false;
  errorMsg = '';
  stockErrors: { [productId: number]: string } = {};

  // Invoice print modal
  showInvoice = false;
  lastInvoice: any = null;

  // Payment methods in Spanish
  readonly paymentMethods = [
    { value: 'cash',     label: 'Efectivo' },
    { value: 'card',     label: 'Tarjeta Débito/Crédito' },
    { value: 'transfer', label: 'Transferencia Bancaria' },
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {}

  // ── Barcode scan ──────────────────────────
  onBarcodeEnter(): void {
    if (!this.barcode.trim()) return;
    this.api.searchProducts(this.barcode).subscribe({
      next: (results) => {
        if (results.length > 0) {
          this.addToCart(results[0]);
        } else {
          this.errorMsg = `No se encontró producto con código "${this.barcode}".`;
          setTimeout(() => this.errorMsg = '', 3000);
        }
        this.barcode = '';
      },
    });
  }

  // ── Product search ────────────────────────
  onSearch(): void {
    clearTimeout(this.searchTimeout);
    if (!this.searchTerm.trim()) { this.searchResults = []; return; }
    this.searchTimeout = setTimeout(() => {
      this.api.searchProducts(this.searchTerm).subscribe({
        next: (d) => (this.searchResults = d),
      });
    }, 280);
  }

  // ── Cart actions ──────────────────────────
  addToCart(product: any): void {
    if (product.stock <= 0) {
      this.errorMsg = `"${product.name}" no tiene stock disponible.`;
      setTimeout(() => this.errorMsg = '', 3000);
      return;
    }
    const existing = this.cartItems.find((i) => i.product.id === product.id);
    if (existing) {
      if (existing.qty >= product.stock) {
        this.stockErrors[product.id] = `Stock máximo disponible: ${product.stock}`;
        setTimeout(() => delete this.stockErrors[product.id], 3000);
        return;
      }
      existing.qty++;
    } else {
      this.cartItems.push({ product, qty: 1 });
    }
    this.searchResults = [];
    this.searchTerm = '';
    delete this.stockErrors[product.id];
  }

  increaseQty(item: CartItem): void {
    if (item.qty >= item.product.stock) {
      this.stockErrors[item.product.id] = `Stock máximo: ${item.product.stock}`;
      setTimeout(() => delete this.stockErrors[item.product.id], 3000);
      return;
    }
    item.qty++;
    delete this.stockErrors[item.product.id];
  }

  decreaseQty(item: CartItem): void {
    if (item.qty <= 1) this.removeFromCart(item);
    else item.qty--;
    delete this.stockErrors[item.product.id];
  }

  setQty(item: CartItem, val: number): void {
    const qty = Math.max(1, Math.min(val, item.product.stock));
    item.qty = qty;
    if (val > item.product.stock) {
      this.stockErrors[item.product.id] = `Stock máximo: ${item.product.stock}`;
      setTimeout(() => delete this.stockErrors[item.product.id], 3000);
    }
  }

  removeFromCart(item: CartItem): void {
    this.cartItems = this.cartItems.filter((i) => i !== item);
    delete this.stockErrors[item.product.id];
  }

  clearCart(): void {
    this.cartItems = [];
    this.amountReceived = null;
    this.errorMsg = '';
    this.stockErrors = {};
  }

  // ── Totals ────────────────────────────────
  get subtotal(): number {
    return this.cartItems.reduce((s, i) => s + i.product.salePrice * i.qty, 0);
  }
  get cambio(): number {
    if (this.paymentMethod !== 'cash') return 0;
    return Math.max(0, (this.amountReceived || 0) - this.subtotal);
  }
  get totalArticulos(): number {
    return this.cartItems.reduce((s, i) => s + i.qty, 0);
  }
  get paymentLabel(): string {
    return this.paymentMethods.find(p => p.value === this.paymentMethod)?.label || '';
  }

  // ── Validations ───────────────────────────
  get canConfirm(): boolean {
    if (this.cartItems.length === 0) return false;
    if (this.paymentMethod === 'cash' && (this.amountReceived || 0) < this.subtotal) return false;
    return true;
  }

  get confirmTooltip(): string {
    if (this.cartItems.length === 0) return 'Agrega productos al carrito';
    if (this.paymentMethod === 'cash' && (this.amountReceived || 0) < this.subtotal)
      return 'El monto recibido es menor al total';
    return '';
  }

  // ── Confirm sale ──────────────────────────
  confirmSale(): void {
    if (!this.canConfirm || this.saving) return;
    this.saving = true;
    this.errorMsg = '';

    const payload = {
      paymentMethod: this.paymentMethod,
      amountReceived: this.amountReceived,
      details: this.cartItems.map((i) => ({ productId: i.product.id, quantity: i.qty })),
    };

    this.api.createInvoice(payload).subscribe({
      next: (invoice) => {
        this.saving = false;
        // Build invoice data for printing
        this.lastInvoice = {
          ...invoice,
          items: this.cartItems.map(i => ({
            name: i.product.name,
            qty: i.qty,
            price: i.product.salePrice,
            subtotal: i.product.salePrice * i.qty,
          })),
          subtotal: this.subtotal,
          paymentMethod: this.paymentLabel,
          amountReceived: this.amountReceived,
          cambio: this.cambio,
          date: new Date(),
        };
        this.showInvoice = true;
        this.clearCart();
      },
      error: (err) => {
        this.saving = false;
        this.errorMsg = err?.error?.message || 'Error al procesar la venta. Intenta de nuevo.';
      },
    });
  }

  // ── Invoice print ─────────────────────────
  printInvoice(): void {
    const printContent = document.getElementById('invoice-print-area');
    if (!printContent) return;
    const win = window.open('', '_blank', 'width=400,height=600');
    if (!win) return;
    win.document.write(`
      <html>
        <head>
          <title>Factura - RenuevoSport</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Courier New', monospace; font-size: 12px; padding: 16px; color: #000; }
            .store-name { font-size: 18px; font-weight: bold; text-align: center; margin-bottom: 2px; }
            .store-sub  { font-size: 11px; text-align: center; color: #555; margin-bottom: 12px; }
            .divider    { border: none; border-top: 1px dashed #000; margin: 8px 0; }
            .row        { display: flex; justify-content: space-between; margin-bottom: 3px; }
            .label      { color: #555; }
            .items-header { display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 4px; border-bottom: 1px solid #000; padding-bottom: 4px; }
            .item-row   { display: flex; justify-content: space-between; margin-bottom: 2px; }
            .total-row  { display: flex; justify-content: space-between; font-weight: bold; font-size: 14px; margin-top: 4px; }
            .thank-you  { text-align: center; margin-top: 16px; font-size: 13px; font-weight: bold; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 300);
  }

  closeInvoice(): void {
    this.showInvoice = false;
    this.lastInvoice = null;
  }

  formatCurrency(v: number): string {
    return '$' + (v || 0).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  }

  formatDate(d: Date): string {
    return new Date(d).toLocaleString('es-CO', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit',
    });
  }
}
