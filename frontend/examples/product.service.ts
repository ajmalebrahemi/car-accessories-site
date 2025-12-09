import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}

  list(page = 1) {
    return this.http.get(`${this.base}?page=${page}`);
  }

  get(id: any) {
    return this.http.get(`${this.base}/${id}`);
  }

  create(formData: FormData) {
    return this.http.post(this.base, formData);
  }

  update(id: any, formData: FormData) {
    return this.http.post(`${this.base}/${id}`, formData);
  }

  delete(id: any) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
