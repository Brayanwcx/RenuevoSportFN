import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-cash-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div><h1>Caja Registradora</h1><p>Apertura, cierre y movimientos de caja</p></div>
    </div>
    <div class="stats-grid" style="margin-bottom:20px">
      <div class="stat-card">
        <div class="stat-icon" style="background:var(--info-bg);color:var(--info)">💰</div>
        <div class="stat-value">{{ currentRegister ? 'Abierta' : 'Cerrada' }}</div>
        <div class="stat-label">Estado de caja</div>
      </div>
      <div class="stat-card" *ngIf="!currentRegister">
        <button class="btn btn-success" style="width:100%" (click)="showOpen=true">Abrir Caja</button>
      </div>
      <div class="stat-card" *ngIf="currentRegister">
        <button class="btn btn-danger" style="width:100%" (click)="showClose=true">Cerrar Caja</button>
      </div>
      <div class="stat-card" *ngIf="currentRegister">
        <button class="btn btn-primary" style="width:100%" (click)="showMovement=true">Registrar Movimiento</button>
      </div>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>ID</th><th>Apertura</th><th>Cierre</th><th>Estado</th><th>Diferencia</th></tr></thead>
        <tbody>
          @for (cr of registers; track cr.id) {
            <tr>
              <td>#{{ cr.id }}</td>
              <td>{{ formatCurrency(cr.openingAmount) }}</td>
              <td>{{ cr.closingAmount ? formatCurrency(cr.closingAmount) : '—' }}</td>
              <td><span [class]="cr.status==='open' ? 'badge badge-success' : 'badge badge-info'">{{ cr.status }}</span></td>
              <td>{{ cr.difference != null ? formatCurrency(cr.difference) : '—' }}</td>
            </tr>
          } @empty {
            <tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:32px">No hay registros</td></tr>
          }
        </tbody>
      </table>
    </div>
    @if (showOpen) {
      <div class="modal-backdrop" (click)="showOpen=false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header"><h2>Abrir Caja</h2><button class="modal-close" (click)="showOpen=false">✕</button></div>
          <div class="form-group"><label>Monto Inicial</label><input type="number" class="form-control" [(ngModel)]="openData.openingAmount" /></div>
          <div class="form-group"><label>Notas</label><input class="form-control" [(ngModel)]="openData.notes" /></div>
          <div class="modal-footer"><button class="btn btn-outline" (click)="showOpen=false">Cancelar</button><button class="btn btn-success" (click)="open()">Abrir</button></div>
        </div>
      </div>
    }
    @if (showClose) {
      <div class="modal-backdrop" (click)="showClose=false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header"><h2>Cerrar Caja</h2><button class="modal-close" (click)="showClose=false">✕</button></div>
          <div class="form-group"><label>Monto Real en Caja</label><input type="number" class="form-control" [(ngModel)]="closeData.closingAmount" /></div>
          <div class="form-group"><label>Notas</label><input class="form-control" [(ngModel)]="closeData.notes" /></div>
          <div class="modal-footer"><button class="btn btn-outline" (click)="showClose=false">Cancelar</button><button class="btn btn-danger" (click)="close()">Cerrar Caja</button></div>
        </div>
      </div>
    }
    @if (showMovement) {
      <div class="modal-backdrop" (click)="showMovement=false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header"><h2>Registrar Movimiento</h2><button class="modal-close" (click)="showMovement=false">✕</button></div>
          <div class="form-group"><label>Tipo</label><select class="form-control" [(ngModel)]="movData.type"><option value="income">Entrada</option><option value="expense">Salida</option></select></div>
          <div class="form-group"><label>Monto</label><input type="number" class="form-control" [(ngModel)]="movData.amount" /></div>
          <div class="form-group"><label>Razón</label><input class="form-control" [(ngModel)]="movData.reason" /></div>
          <div class="modal-footer"><button class="btn btn-outline" (click)="showMovement=false">Cancelar</button><button class="btn btn-primary" (click)="addMovement()">Registrar</button></div>
        </div>
      </div>
    }
  `,
})
export class CashRegisterComponent implements OnInit {
  registers: any[] = [];
  currentRegister: any = null;
  showOpen = false; showClose = false; showMovement = false;
  openData: any = { openingAmount: 0 }; closeData: any = { closingAmount: 0 }; movData: any = { type: 'income', amount: 0 };

  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() {
    this.api.getCashRegisters().subscribe({ next: (d) => (this.registers = d) });
    this.api.getCurrentCashRegister().subscribe({ next: (d) => (this.currentRegister = d), error: () => (this.currentRegister = null) });
  }
  open() { this.api.openCashRegister(this.openData).subscribe({ next: () => { this.showOpen = false; this.load(); } }); }
  close() { this.api.closeCashRegister(this.closeData).subscribe({ next: () => { this.showClose = false; this.load(); } }); }
  addMovement() { this.api.addCashMovement(this.movData).subscribe({ next: () => { this.showMovement = false; this.load(); } }); }
  formatCurrency(v: number): string { return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(v || 0); }
}
