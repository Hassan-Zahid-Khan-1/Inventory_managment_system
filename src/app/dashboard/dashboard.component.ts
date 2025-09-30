import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { DashboardService } from '../services/dashboard.service';
declare const lucide: any;



@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {

  data={
    product_count:{},
    purchase_count:{},
    sales_count:{}
  }
 
  constructor( private router:Router , private dashboardService:DashboardService) {}
  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }

  signout(){
    localStorage.clear();
    this.router.navigate(['/login']);

  }

  ngOnInit(): void {
    this.get_dashboard_data();
  }

  get_dashboard_data(){
    this.dashboardService.get_dashboard_data().subscribe({
      next: (res) => {
        this.data = res; 
        console.log('dashboard loaded:', this.data);
      },
      error: (err) => {
        console.error('Error loading data:', err);
      }
    });
  }
}