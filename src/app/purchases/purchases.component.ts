import { Component, AfterViewInit, OnInit } from '@angular/core';
import { PurchaseService } from '../services/purchase.service';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
declare const lucide: any;

@Component({
  selector: 'app-purchases',
  templateUrl: './purchases.component.html',
  styleUrls: ['./purchases.component.css']
})
export class PurchasesComponent implements AfterViewInit, OnInit {

  purchases: any[] = [];
   // Store fetched purchases


  constructor(private purchaseService: PurchaseService, private userservices:UserService ,private router:Router) { }

  ngOnInit(): void {
    this.getPurchases();
   
    
  }

  ngAfterViewInit(): void {
    lucide.createIcons();
  }


  

  getPurchases() {
    this.purchaseService.get_all_purchases().subscribe({
      next: (res: any) => {
        this.purchases = res;   // assuming backend returns { data: [...] }
      
      },
      error: (err: any) => {
        console.error('Error fetching purchases:', err);
        alert('Failed to fetch purchases. Please try again later.');
      }
    });
  }

   signout(){
    localStorage.clear();
    this.router.navigate(['/login']);

  }
}
