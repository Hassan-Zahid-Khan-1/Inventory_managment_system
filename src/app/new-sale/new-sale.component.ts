import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ProductService } from '../services/product.service';
import { SaleServicesSalesService } from '../services/sale-services-sales.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-new-sale',
  templateUrl: './new-sale.component.html',
  styleUrls: ['./new-sale.component.css']
})
export class NewSaleComponent implements OnInit {

 saleData = {
  Username:localStorage.getItem('Username'), 
  Product_id: null as number | null,
  Quantity_sold: null as number | null,
  Customer_name: ''
};

  User:any[]=[];
    selectedUserId: number | null = null;

  Products:any[]=[];


  
  constructor(private userService: UserService , private Productservices:ProductService , private saleservicessale:SaleServicesSalesService ,private route:Router) {}

  ngOnInit() {
    this.all_users();
    this.all_products();
  
    
  }

  all_users(){
    this.userService.get_all_users().subscribe({
      next:(res)=>{
        this.User=res;
       console.log(this.User);
        
      },
      error:(err)=>{
        console.log(err);
      }
    })}


      all_products(){
    this.Productservices.getAllProducts().subscribe({
      next:(res)=>{
        this.Products=res;
       console.log(this.Products);
       
      },
      error:(err)=>{
        console.log(err);
      }
    })
}


submit_sale(){
  this.saleservicessale.new_sale(this.saleData).subscribe({
    
    next:(res)=>{
      console.log(res);
      alert("Sale created successfully!");
      this.route.navigate(['/sales']);
   
}})


}}