import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  roles: any[] = [];
  showModal = false;
  editMode = false;
  selected: any = {};

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.load();
    this.api.getRoles().subscribe({ next: (d) => (this.roles = d) });
  }
  load() { this.api.getUsers().subscribe({ next: (d) => (this.users = d) }); }
  openCreate() {
    this.editMode = false;
    this.selected = { isActive: true, roleIds: [] };
    this.showModal = true;
  }
  openEdit(u: any) {
    this.editMode = true;
    this.selected = { ...u, roleIds: u.roles?.map((r: any) => r.id) || [] };
    this.showModal = true;
  }
  toggleRole(roleId: number) {
    const idx = this.selected.roleIds.indexOf(roleId);
    if (idx > -1) this.selected.roleIds.splice(idx, 1);
    else this.selected.roleIds.push(roleId);
  }
  save() {
    const obs = this.editMode
      ? this.api.updateUser(this.selected.id, this.selected)
      : this.api.createUser(this.selected);
    obs.subscribe({ next: () => { this.showModal = false; this.load(); } });
  }
  delete(id: number) {
    if (confirm('¿Eliminar este usuario?'))
      this.api.deleteUser(id).subscribe({ next: () => this.load() });
  }
}
