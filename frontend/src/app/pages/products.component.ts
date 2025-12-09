import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  template: `
    <h2>Products</h2>
    <div class="row g-3 mt-3">
      <div class="col-sm-6 col-md-4 col-lg-3" *ngFor="let p of products">
        <app-product-card [product]="p"></app-product-card>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
  products: any[] = [];
  constructor(private productService: ProductService) {}
  ngOnInit() { this.productService.list().subscribe((res: any) => this.products = res.data || res); }
}
