import { Component, OnInit, AfterViewInit } from '@angular/core';

declare const lucide: any;
import { ProductService, Product } from '../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit, AfterViewInit {

  products: Product[] = [];
  loading = false;
  
  

  constructor(private productService: ProductService ,private router:Router) {}

  ngOnInit(): void {
    this.loadProducts();

  }

  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        console.log(this.products)
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        this.loading = false;
      }
    });
  }


delete_product(product_id: number) {
  this.productService.delete_product(product_id).subscribe({
    next: (res) => {
      
      alert("Product deleted");
      this.router.navigate(['/dashboard'])


      // remove product from local list so UI updates immediately
 
    },
    error: (err) => {
      console.error('Error deleting product:', err);
      alert("Failed to delete product");
    }
  });
}


 signout(){
    localStorage.clear();
    this.router.navigate(['/login']);

  }

}


