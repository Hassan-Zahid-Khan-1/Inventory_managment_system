import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
// Category interface
export interface Category {
  Category_id:"";
  Category_name:"";
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private api_url = 'http://127.0.0.1:5000/category/get_all_category'; // Flask 
    private api_url_add = 'http://127.0.0.1:5000/category/add_category';
 private apideleteUrl = 'http://127.0.0.1:5000/category/delete_category';

  constructor(private http: HttpClient) {}

  // Get all categories
  getAllCategories(): Observable<Category[]> {
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('Username');
    
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Username': username || ''
      });
    
    return this.http.get<Category[]>(this.api_url, { headers });
  }

  add_new_category(category:any): Observable<any> {
    return this.http.post(this.api_url_add, category);
}




delete_category(Category_id: number) {
  return this.http.delete(`${this.apideleteUrl}/${Category_id}`);
}

}