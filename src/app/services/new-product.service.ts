import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewProductService {

  constructor(private http:HttpClient) { }
  api_url=" http://127.0.0.1:5000/products/products"

  add_new_product(data:any):Observable<any[]>{
    return this.http.post<any[]>(this.api_url,data)
  }


}
