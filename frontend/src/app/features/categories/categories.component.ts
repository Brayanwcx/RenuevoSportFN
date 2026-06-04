import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div>
        <h1>Categorías</h1>
        <p>Gestión de categorías de productos</p>
      </div>
      <button class="btn btn-primary" (click)="openCreate()">+ Nueva Categoría</button>
    </div>

    <div class="card" style="padding: 0; overflow: hidden;">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Estado</th>
              <th class="text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (c of items; track c.id) {
              <tr>
                <td>
                  <strong class="font-bold">{{ c.name }}</strong>
                </td>
                <td class="text-muted">{{ c.description || '—' }}</td>
                <td>
                  <span [class]="c.isActive ? 'badge badge-success' : 'badge badge-danger'">
                    {{ c.isActive ? 'Activa' : 'Inactiva' }}
                  </span>
                </td>
                <td class="text-right">
                  <button class="btn btn-sm btn-outline mr-2" (click)="openEdit(c)">Editar</button>
                  <button class="btn btn-sm btn-danger" (click)="delete(c.id)">Eliminar</button>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="4">
                  <div class="empty-state">
                    <div class="empty-icon">📁</div>
                    <h3>No hay categorías</h3>
                    <p>Aún no has registrado ninguna categoría.</p>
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
            <h2>{{ editMode ? 'Editar' : 'Nueva' }} Categoría</h2>
            <button class="modal-x" (click)="showModal=false">✕</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Nombre <span class="required">*</span></label>
              <input class="form-control" [(ngModel)]="selected.name" placeholder="Ej. Accesorios" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label">Descripción</label>
              <input class="form-control" [(ngModel)]="selected.description" placeholder="Descripción de la categoría" />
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
export class CategoriesComponent implements OnInit {
  items: any[] = []; showModal = false; editMode = false; selected: any = {};
  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() { this.api.getCategories().subscribe({ next: (d) => (this.items = d) }); }
  openCreate() { this.editMode = false; this.selected = { isActive: true }; this.showModal = true; }
  openEdit(c: any) { this.editMode = true; this.selected = { ...c }; this.showModal = true; }
  save() {
    const obs = this.editMode ? this.api.updateCategory(this.selected.id, this.selected) : this.api.createCategory(this.selected);
    obs.subscribe({ next: () => { this.showModal = false; this.load(); } });
  }
  delete(id: number) { if (confirm('¿Eliminar?')) this.api.deleteCategory(id).subscribe({ next: () => this.load() }); }
}
