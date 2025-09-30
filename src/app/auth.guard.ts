import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { LocalStorageService } from './services/local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private localStorageService: LocalStorageService, private router: Router) {}

  canActivate(): boolean {
    const token = this.localStorageService.getToken();

    if (token) {
      // ✅ token exists → allow access
      return true;
    } else {
      // ❌ no token → redirect to login
      this.router.navigate(['/login']);
      return false;
    }
  }
}
