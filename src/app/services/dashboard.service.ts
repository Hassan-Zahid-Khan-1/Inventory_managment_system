import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http:HttpClient) { }


  api_url="http://127.0.0.1:5000/dashboard/all"


  get_dashboard_data(): Observable<any> {

    const token = localStorage.getItem('token');
  const Username = localStorage.getItem('Username');

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`,
    'Username': Username || ''
  });
      



    return this.http.get(`${this.api_url}`, { headers });
  }



}
