import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

   setToken(token: string) {
    localStorage.setItem('token', token);
  }
 setUsername(Username: string) {
    localStorage.setItem('Username', Username);
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }
getUsername(): string | null {
    return localStorage.getItem('Username');
  }
  removeToken() {
    localStorage.removeItem('token');
  }
  removeUsername() {
    localStorage.removeItem('Username');
  } 
}
