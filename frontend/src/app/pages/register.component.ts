import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  template: `
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h3>Register</h3>
        <form (ngSubmit)="register()">
          <div class="mb-3">
            <label>Name</label>
            <input class="form-control" [(ngModel)]="name" name="name" required />
          </div>
          <div class="mb-3">
            <label>Email</label>
            <input class="form-control" [(ngModel)]="email" name="email" required />
          </div>
          <div class="mb-3">
            <label>Password</label>
            <input type="password" class="form-control" [(ngModel)]="password" name="password" required />
          </div>
          <button class="btn btn-primary">Register</button>
        </form>
      </div>
    </div>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) {}
  register() {
    this.auth.register({ name: this.name, email: this.email, password: this.password }).subscribe((res: any) => {
      localStorage.setItem('user', JSON.stringify(res.user));
      this.router.navigate(['/']);
    });
  }
}
