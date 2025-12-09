import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h3>Login</h3>
        <form (ngSubmit)="login()">
          <div class="mb-3">
            <label>Email</label>
            <input class="form-control" [(ngModel)]="email" name="email" required />
          </div>
          <div class="mb-3">
            <label>Password</label>
            <input type="password" class="form-control" [(ngModel)]="password" name="password" required />
          </div>
          <button class="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) {}
  login() {
    this.auth.login({ email: this.email, password: this.password }).subscribe((res: any) => {
      localStorage.setItem('user', JSON.stringify(res.user));
      this.router.navigate(['/']);
    });
  }
}
