import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.component.html',
})
export class InventoryComponent implements OnInit {
  movements: any[] = [];
  showModal = false;
  newMov: any = { type: 'entry', quantity: 1 };

  constructor(private api: ApiService) {}
  ngOnInit() { this.load(); }
  load() { this.api.getInventoryMovements().subscribe({ next: (d) => (this.movements = d) }); }
  create() {
    this.api.createInventoryMovement(this.newMov).subscribe({
      next: () => { this.showModal = false; this.load(); },
    });
  }
}
