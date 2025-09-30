import { Component } from '@angular/core';
import { CategoryService } from '../services/category.service';
import { Router } from '@angular/router';
import { User } from 'lucide';

@Component({
  selector: 'app-new-category',
  templateUrl: './new-category.component.html',
  styleUrls: ['./new-category.component.css']
})
export class NewCategoryComponent {
Category={
  Category_name:'',
  Username:localStorage.getItem('Username')
  }

  constructor(private categoryService: CategoryService, private router:Router) {}

  onSubmit() {
    this.add_new_category();
  }

  add_new_category() {
    this.categoryService.add_new_category(this.Category).subscribe({
      next: (res) => {
        console.log('Category added:', res);
        alert('Category added successfully!');
        this.router.navigate(['/category']);

      },
      error: (err) => {
        console.error('Error adding category:', err);
      }
    });
  }
}
