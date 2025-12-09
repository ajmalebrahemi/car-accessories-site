import { Component, OnInit } from '@angular/core';
import { ProductService } from './product.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styles: [`.admin-container { padding: 20px; }`]
})
export class AdminComponent implements OnInit {
  products: any[] = [];
  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.productService.list().subscribe((res: any) => {
      this.products = res.data || res;
    });
  }

  deleteProduct(id: any) {
    if (!confirm('Delete this product?')) return;
    this.productService.delete(id).subscribe(() => this.load());
  }
}
