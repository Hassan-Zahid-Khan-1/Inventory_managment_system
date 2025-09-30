import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';

export interface Sales {
  Product_name: string;
  User_name: string;
  Price: number;
  Quantity_sold: number;
  Total_price: number;
  Sale_date: Date;
  Customer_name: string;
}

@Injectable({
  providedIn: 'root'
})


export class SaleServicesSalesService {
  constructor(private http:HttpClient) { }
  url_api=" http://127.0.0.1:5000/sales/"
  create_sale_api=" http://127.0.0.1:5000/sales/create_sale"

  


  get_all_sales(): Observable<Sales[]> {
  const headers = new HttpHeaders({
    'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
    'Username': localStorage.getItem('Username') || ''
  });

  return this.http.get<Sales[]>(`${this.url_api}`, { headers });
}


  new_sale(saleData:any):Observable<any>{
    return this.http.post(this.create_sale_api,saleData);
  }
}
