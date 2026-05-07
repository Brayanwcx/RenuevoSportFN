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
      <div><h1>Categorías</h1><p>Gestión de categorías de productos</p></div>
      <button class="btn btn-primary" (click)="openCreate()">+ Nueva</button>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>Nombre</th><th>Descripción</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          @for (c of items; track c.id) {
            <tr>
              <td><strong>{{ c.name }}</strong></td>
              <td>{{ c.description || '—' }}</td>
              <td><span [class]="c.isActive ? 'badge badge-success' : 'badge badge-danger'">{{ c.isActive ? 'Activa' : 'Inactiva' }}</span></td>
              <td>
                <button class="btn btn-sm btn-outline" (click)="openEdit(c)">✏️</button>
                <button class="btn btn-sm btn-danger" (click)="delete(c.id)" style="margin-left:4px">🗑️</button>
              </td>
            </tr>
          } @empty {
            <tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:32px">No hay categorías</td></tr>
          }
        </tbody>
      </table>
    </div>
    @if (showModal) {
      <div class="modal-backdrop" (click)="showModal=false">
        <div class="modal-content" (click)="$event.stopPropagation()">
          <div class="modal-header"><h2>{{ editMode ? 'Editar' : 'Nueva' }} Categoría</h2><button class="modal-close" (click)="showModal=false">✕</button></div>
          <div class="form-group"><label>Nombre</label><input class="form-control" [(ngModel)]="selected.name" /></div>
          <div class="form-group"><label>Descripción</label><input class="form-control" [(ngModel)]="selected.description" /></div>
          <div class="modal-footer">
            <button class="btn btn-outline" (click)="showModal=false">Cancelar</button>
            <button class="btn btn-primary" (click)="save()">{{ editMode ? 'Actualizar' : 'Crear' }}</button>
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
