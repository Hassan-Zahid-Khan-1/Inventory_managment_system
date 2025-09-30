import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Define product model
export interface Product {
  Product_id: number;
  Product_name: string;
  Price: number;
  Stock_quantity: number;
  Category_name: string;   // category should be text, not number
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'http://127.0.0.1:5000/products/all';
  private apideleteUrl = 'http://127.0.0.1:5000/products/delete';  // Flask endpoint

  constructor(private http: HttpClient) {}

  // Get all products
  getAllProducts(): Observable<Product[]> {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('Username'); // ✅ lowercase key

    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Username': username || ''
    });

    return this.http.get<Product[]>(this.apiUrl, { headers });
  }

  // Delete product
 delete_product(product_id: number) {
  const token = localStorage.getItem('token');
  const username = localStorage.getItem('username');

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Username': username || ''
  });

  return this.http.delete(`${this.apideleteUrl}/${product_id}`, { headers });
}}
