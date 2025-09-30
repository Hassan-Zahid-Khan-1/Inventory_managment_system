import { Component, AfterViewInit, OnInit } from '@angular/core';
import { SaleServicesSalesService } from '../services/sale-services-sales.service';
import { Route } from 'lucide';
import { Router } from '@angular/router';

declare const lucide: any;

@Component({
  selector: 'app-sales',
  templateUrl: './sales.component.html',
  styleUrls: ['./sales.component.css']
})
export class SalesComponent implements AfterViewInit, OnInit {

  sales:any[] = [];

  constructor(private salesService: SaleServicesSalesService, private router:Router) {}

  ngOnInit(): void {
    this.loadSales();
  }

  ngAfterViewInit(): void {
    lucide.createIcons(); // initialize Lucide icons
  }

  loadSales(): void {
    this.salesService.get_all_sales().subscribe({
      next: (data) => {
        this.sales = data;
        console.log('Sales loaded:', this.sales);
      },
      error: (err) => {
       
        console.error('Error loading sales:', err);
      }
    });
  }

   signout(){
    localStorage.clear();
    this.router.navigate(['/login']);

  }
}

