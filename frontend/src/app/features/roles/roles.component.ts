import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './roles.component.html',
})
export class RolesComponent implements OnInit {
  roles: any[] = [];
  modules: any[] = [];
  showModal = false;
  editMode = false;
  selected: any = {};

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.load();
    this.api.getModules().subscribe({ next: (d) => (this.modules = d) });
  }
  load() { this.api.getRoles().subscribe({ next: (d) => (this.roles = d) }); }
  openCreate() {
    this.editMode = false;
    this.selected = { moduleIds: [] };
    this.showModal = true;
  }
  openEdit(r: any) {
    this.editMode = true;
    this.selected = { ...r, moduleIds: r.modules?.map((m: any) => m.id) || [] };
    this.showModal = true;
  }
  toggleModule(modId: number) {
    const idx = this.selected.moduleIds.indexOf(modId);
    if (idx > -1) this.selected.moduleIds.splice(idx, 1);
    else this.selected.moduleIds.push(modId);
  }
  save() {
    const obs = this.editMode
      ? this.api.updateRole(this.selected.id, this.selected)
      : this.api.createRole(this.selected);
    obs.subscribe({ next: () => { this.showModal = false; this.load(); } });
  }
  delete(id: number) {
    if (confirm('¿Eliminar este rol?'))
      this.api.deleteRole(id).subscribe({ next: () => this.load() });
  }
}
