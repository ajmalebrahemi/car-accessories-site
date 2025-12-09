import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    const token = this.auth.getToken();
    // Simple client-side guard: production apps should verify role from server
    if (!token) {
      this.router.navigate(['/login']);
      return false;
    }
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && user.role === 'admin') return true;
    this.router.navigate(['/']);
    return false;
  }
}
