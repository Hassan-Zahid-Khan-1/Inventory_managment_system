import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CategoryService } from '../services/category.service';
import { Router } from '@angular/router';
declare const lucide: any;

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements AfterViewInit, OnInit {

 

  constructor(private categoryService: CategoryService,
    private router:Router
  ) {}
 categories: any[] = []; // store API response here
  ngOnInit(): void {
    this.get_categories();
  }

  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }

  get_categories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res: any) => {
        this.categories = res.categories; // ✅ extract the array
        console.log('Categories loaded:', this.categories);
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }







  delete_category(Category_id: number) {
  this.categoryService.delete_category(Category_id).subscribe({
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
}
