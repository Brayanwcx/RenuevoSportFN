import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly API = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // ─── Dashboard ───
  getStats(): Observable<any> {
    return this.http.get(`${this.API}/dashboard/stats`);
  }
  getTopProducts(): Observable<any> {
    return this.http.get(`${this.API}/dashboard/top-products`);
  }
  getRecentInvoices(): Observable<any> {
    return this.http.get(`${this.API}/dashboard/recent-invoices`);
  }
  getLowStock(): Observable<any> {
    return this.http.get(`${this.API}/dashboard/low-stock`);
  }
  getSalesReport(startDate: string, endDate: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/dashboard/sales-report?startDate=${startDate}&endDate=${endDate}`);
  }

  // ─── Products ───
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/products`);
  }
  getProduct(id: number): Observable<any> {
    return this.http.get(`${this.API}/products/${id}`);
  }
  createProduct(data: any): Observable<any> {
    return this.http.post(`${this.API}/products`, data);
  }
  updateProduct(id: number, data: any): Observable<any> {
    return this.http.patch(`${this.API}/products/${id}`, data);
  }
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.API}/products/${id}`);
  }
  searchProducts(q: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/products/search?q=${q}`);
  }

  // ─── Categories ───
  getCategories(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/categories`);
  }
  createCategory(data: any): Observable<any> {
    return this.http.post(`${this.API}/categories`, data);
  }
  updateCategory(id: number, data: any): Observable<any> {
    return this.http.patch(`${this.API}/categories/${id}`, data);
  }
  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.API}/categories/${id}`);
  }

  // ─── Brands ───
  getBrands(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/brands`);
  }
  createBrand(data: any): Observable<any> {
    return this.http.post(`${this.API}/brands`, data);
  }
  updateBrand(id: number, data: any): Observable<any> {
    return this.http.patch(`${this.API}/brands/${id}`, data);
  }
  deleteBrand(id: number): Observable<any> {
    return this.http.delete(`${this.API}/brands/${id}`);
  }

  // ─── Invoices ───
  getInvoices(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/invoices`);
  }
  getInvoice(id: number): Observable<any> {
    return this.http.get(`${this.API}/invoices/${id}`);
  }
  createInvoice(data: any): Observable<any> {
    return this.http.post(`${this.API}/invoices`, data);
  }
  cancelInvoice(id: number): Observable<any> {
    return this.http.patch(`${this.API}/invoices/${id}/cancel`, {});
  }

  // ─── Cash Register ───
  getCashRegisters(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/cash-register`);
  }
  getCurrentCashRegister(): Observable<any> {
    return this.http.get(`${this.API}/cash-register/current`);
  }
  openCashRegister(data: any): Observable<any> {
    return this.http.post(`${this.API}/cash-register/open`, data);
  }
  closeCashRegister(data: any): Observable<any> {
    return this.http.post(`${this.API}/cash-register/close`, data);
  }
  addCashMovement(data: any): Observable<any> {
    return this.http.post(`${this.API}/cash-register/movement`, data);
  }

  // ─── Inventory Movements ───
  getInventoryMovements(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/inventory-movements`);
  }
  createInventoryMovement(data: any): Observable<any> {
    return this.http.post(`${this.API}/inventory-movements`, data);
  }

  // ─── Users ───
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/users`);
  }
  getUser(id: number): Observable<any> {
    return this.http.get(`${this.API}/users/${id}`);
  }
  createUser(data: any): Observable<any> {
    return this.http.post(`${this.API}/users`, data);
  }
  updateUser(id: number, data: any): Observable<any> {
    return this.http.put(`${this.API}/users/${id}`, data);
  }
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.API}/users/${id}`);
  }

  // ─── Roles ───
  getRoles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/roles`);
  }
  createRole(data: any): Observable<any> {
    return this.http.post(`${this.API}/roles`, data);
  }
  updateRole(id: number, data: any): Observable<any> {
    return this.http.patch(`${this.API}/roles/${id}`, data);
  }
  deleteRole(id: number): Observable<any> {
    return this.http.delete(`${this.API}/roles/${id}`);
  }

  // ─── Modules ───
  getModules(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API}/modules`);
  }
}
