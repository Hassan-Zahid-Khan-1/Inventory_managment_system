import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) { }
  api_url=" http://127.0.0.1:5000/auth/users"


get_all_users():Observable<any>{
  return this.http.get(this.api_url);

}
}
