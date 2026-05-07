import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent {
  sidebarCollapsed = false;
  pageTitle = 'Dashboard';

  menuItems = [
    {
      path: '/dashboard',
      label: 'Dashboard',
      title: 'Dashboard',
      icon: 'bx bx-grid-alt',
    },
    {
      path: '/products',
      label: 'Inventario',
      title: 'Inventario - Productos',
      icon: 'bx bx-archive',
    },
    {
      path: '/categories',
      label: 'Categorías',
      title: 'Categorías de Productos',
      icon: 'bx bx-category',
    },
    {
      path: '/brands',
      label: 'Marcas',
      title: 'Marcas de Productos',
      icon: 'bx bx-purchase-tag',
    },
    {
      path: '/invoices',
      label: 'Punto de Venta',
      title: 'Ventas - Punto de Venta',
      icon: 'bx bx-cart',
    },
    {
      path: '/cash-register',
      label: 'Flujo de Caja',
      title: 'Caja - Registros',
      icon: 'bx bx-wallet',
    },
    {
      path: '/reports',
      label: 'Reportes',
      title: 'Reportes - Ventas',
      icon: 'bx bx-line-chart',
    },
  ];

  constructor(
    public authService: AuthService,
    private router: Router,
  ) {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => {
        const url = this.router.url.split('?')[0];
        const match = this.menuItems.find((m) => m.path === url);
        if (match) this.pageTitle = match.title;
      });
  }

  onRouteActivate(_comp: any) {
    const url = this.router.url.split('?')[0];
    const match = this.menuItems.find((m) => m.path === url);
    if (match) this.pageTitle = match.title;
  }

  logout(): void {
    this.authService.logout();
  }
}
