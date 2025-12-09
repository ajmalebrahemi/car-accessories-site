import { Component, OnInit } from '@angular/core';
import AOS from 'aos';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  template: `
    <section class="hero row align-items-center">
      <div class="col-md-6">
        <h1 class="display-5">Premium Car Accessories</h1>
        <p class="lead text-muted">High-quality accessories to upgrade, protect and style your vehicle.</p>
        <a class="btn btn-primary btn-lg" routerLink="/products">Shop Now</a>
      </div>
      <div class="col-md-6 text-center">
        <img src="/assets/hero-car.png" alt="car" class="img-fluid" style="max-height:260px;" />
      </div>
    </section>

    <section class="mt-5">
      <h3>Featured Products</h3>
      <div class="row g-3 mt-3">
        <div class="col-sm-6 col-md-4 col-lg-3" *ngFor="let p of products">
          <app-product-card [product]="p"></app-product-card>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  products: any[] = [];
  constructor(private productService: ProductService) {}
  ngOnInit() {
    AOS.init({ duration: 700, once: true });
    this.productService.list().subscribe((res: any) => this.products = res.data || res);
  }
}
