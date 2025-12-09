import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}
  canActivate(): boolean {
    const token = localStorage.getItem('auth_token');
    if (!token) { this.router.navigate(['/login']); return false; }
    const user = JSON.parse(localStorage.getItem('user') || 'null');
    if (user && user.role === 'admin') return true;
    this.router.navigate(['/']);
    return false;
  }
}
