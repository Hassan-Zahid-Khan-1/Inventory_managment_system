import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {

  constructor( private http:HttpClient) { }
api_url="http://127.0.0.1:5000/purchase/all"


get_all_purchases(): Observable<any> {
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
    'Username': localStorage.getItem('Username') || ''
  });

  return this.http.get(`${this.api_url}`, { headers });
}}