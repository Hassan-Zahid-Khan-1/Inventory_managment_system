import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewPurchaseService {

  constructor( private http:HttpClient) { }

api_url="http://127.0.0.1:5000/purchase/add_purchase"

new_purchase(new_purchase_data:any):Observable<any>{
  return this.http.post(this.api_url,new_purchase_data);  }
}
