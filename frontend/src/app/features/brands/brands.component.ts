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
      <div><h1>Marcas</h1><p>Gestión de marcas de ropa</p></div>
      <button class="btn btn-primary" (click)="openCreate()">+ Nueva</button>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>Nombre</th><th>Logo URL</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          @for (b of items; track b.id) {
            <tr>
              <td><strong>{{ b.name }}</strong></td>
              <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis">{{ b.logoUrl || '—' }}</td>
              <td><span [class]="b.isActive ? 'badge badge-success' : 'badge badge-danger'">{{ b.isActive ? 'Activa' : 'Inactiva' }}</span></td>
              <td>
                <button class="btn btn-sm btn-outline" (click)="openEdit(b)">✏️</button>
                <button class="btn btn-sm btn-danger" (click)="delete(b.id)" style="margin-left:4px">🗑️</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:32px">No hay marcas</td></tr>
          }
        </tbody>
      </table>
    </div>
    @if (showModal) {
      <div class="modal-backdrop" (click)="showModal=false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header"><h2>{{ editMode ? 'Editar' : 'Nueva' }} Marca</h2><button class="modal-close" (click)="showModal=false">✕</button></div>
          <div class="form-group"><label>Nombre</label><input class="form-control" [(ngModel)]="selected.name" /></div>
          <div class="form-group"><label>Logo URL</label><input class="form-control" [(ngModel)]="selected.logoUrl" /></div>
          <div class="modal-footer">
            <button class="btn btn-outline" (click)="showModal=false">Cancelar</button>
            <button class="btn btn-primary" (click)="save()">{{ editMode ? 'Actualizar' : 'Crear' }}</button>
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
