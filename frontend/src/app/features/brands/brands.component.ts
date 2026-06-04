import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div>
        <h1>Marcas</h1>
        <p>Gestión de marcas de ropa y accesorios</p>
      </div>
      <button class="btn btn-primary" (click)="openCreate()">+ Nueva Marca</button>
    </div>

    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Logo URL</th>
              <th>Estado</th>
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (b of items; track b.id) {
              <tr>
                <td>
                  <strong class="font-bold">{{ b.name }}</strong>
                </td>
                <td class="text-muted" style="max-width:200px; white-space: nowrap; overflow:hidden; text-overflow:ellipsis" title="{{ b.logoUrl }}">
                  {{ b.logoUrl || '—' }}
                </td>
                <td>
                  <span [class]="b.isActive ? 'badge badge-success' : 'badge badge-danger'">
                    {{ b.isActive ? 'Activa' : 'Inactiva' }}
                  </span>
                </td>
                <td class="text-right">
                  <button class="btn btn-sm btn-outline mr-2" (click)="openEdit(b)">Editar</button>
                  <button class="btn btn-sm btn-danger" (click)="delete(b.id)">Eliminar</button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="4">
                  <div class="empty-state">
                    <div class="empty-icon">🏷️</div>
                    <h3>No hay marcas</h3>
                    <p>Aún no has registrado ninguna marca.</p>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>

    @if (showModal) {
      <div class="modal-backdrop" (click)="showModal=false">
        <div class="modal-panel" (click)="$event.stopPropagation()">
          <div class="modal-head">
            <h2>{{ editMode ? 'Editar' : 'Nueva' }} Marca</h2>
            <button class="modal-x" (click)="showModal=false">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Nombre <span class="required">*</span></label>
              <input class="form-control" [(ngModel)]="selected.name" placeholder="Ej. Nike" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">Logo URL</label>
              <input class="form-control" [(ngModel)]="selected.logoUrl" placeholder="https://..." />
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn btn-outline" (click)="showModal=false">Cancelar</button>
            <button class="btn btn-primary" (click)="save()">{{ editMode ? 'Actualizar' : 'Guardar' }}</button>
          </div>
        </div>
      </div>
    }
  `,
})
export class BrandsComponent implements OnInit {
  items: any[] = []; showModal = false; editMode = false; selected: any = {};
  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() { this.api.getBrands().subscribe({ next: (d) => (this.items = d) }); }
  openCreate() { this.editMode = false; this.selected = { isActive: true }; this.showModal = true; }
  openEdit(b: any) { this.editMode = true; this.selected = { ...b }; this.showModal = true; }
  save() {
    const obs = this.editMode ? this.api.updateBrand(this.selected.id, this.selected) : this.api.createBrand(this.selected);
    obs.subscribe({ next: () => { this.showModal = false; this.load(); } });
  }
  delete(id: number) { if (confirm('¿Eliminar?')) this.api.deleteBrand(id).subscribe({ next: () => this.load() }); }
}
