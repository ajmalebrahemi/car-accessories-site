import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'auth_token';
  constructor(private http: HttpClient) {}

  register(payload: any) {
    return this.http.post(`${environment.apiUrl}/auth/register`, payload).pipe(
      tap((res: any) => this.setToken(res.token))
    );
  }

  login(payload: any) {
    return this.http.post(`${environment.apiUrl}/auth/login`, payload).pipe(
      tap((res: any) => this.setToken(res.token))
    );
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem('user');
  }
}
