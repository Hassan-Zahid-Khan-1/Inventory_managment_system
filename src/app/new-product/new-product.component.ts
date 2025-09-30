import { Component, OnInit } from '@angular/core';
import { NewProductService } from '../services/new-product.service';
import { Router } from '@angular/router';
import { CategoryService } from '../services/category.service';
import { LocalStorageService } from '../services/local-storage.service';

@Component({
  selector: 'app-new-product',
  templateUrl: './new-product.component.html',
  styleUrls: ['./new-product.component.css']
})
export class NewProductComponent implements OnInit {

  



 

  categories: any[] = []; // must be an array

  constructor(
    private new_product_services: NewProductService,
    private router: Router,
    private categoryservice: CategoryService,
    private localStorageService: LocalStorageService
  ) {}

  
   // ✅ consistent casing

   new_product = {
    Product_name: "",
    Stock_quantity: "",
    Price: "",
    Category_name: "",
    Username:localStorage.getItem('Username')
    
    
  };

  ngOnInit(): void {
    this.get_categories();
  }

  get_categories(): void {
    this.categoryservice.getAllCategories().subscribe({
      next: (res: any) => {
        this.categories = res.categories; // ✅ extract the array
        console.log('Categories loaded:', this.categories);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  onsubmit(): void {
    console.log(this.new_product);
    this.add_new_product();
  }
 
  add_new_product(): void {
    this.new_product_services.add_new_product(this.new_product).subscribe(() => {
      this.router.navigate(['/products']);
    });
  }
}
