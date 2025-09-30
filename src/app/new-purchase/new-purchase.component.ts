import { Component } from '@angular/core';
import { ProductService } from '../services/product.service';
import { UserService } from '../services/user.service';
import { NewPurchaseService } from '../services/new-purchase.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-purchase',
  templateUrl: './new-purchase.component.html',
  styleUrls: ['./new-purchase.component.css']
})
export class NewPurchaseComponent {

  constructor(private productService: ProductService , private userservices:UserService , private newpurchase:NewPurchaseService , private router:Router) {}
  
  Products:any[]=[];
  Users:any[]=[];

  new_purchase_data = {
    Username:localStorage.getItem('Username'),              // Or fetch dynamically (e.g. logged-in user)
    Product_id: '',
    Quantity_added: '',
    Supplier_name: ''
  };


  ngOnInit() {
    this.all_products();
    this.get_users();
    
  }

  get_users() {
  this.userservices.get_all_users().subscribe({
    next: (res: any) => {
      // if your backend returns { data: [...] }
      this.Users = res;  
      console.log("Users loaded:", this.Users);
    },
    error: (err) => {
      console.error("Error fetching users:", err);
    }
  });
}


onsubmit() {
 this.new_purchase();
}


new_purchase(){
  this.newpurchase.new_purchase(this.new_purchase_data).subscribe({
    next:(res)=>{
      console.log(res);
      alert("Purchase added successfully");
      this.router.navigate(['/purchase']);
      
    },
    error:(err)=>{
      console.log(err);
      alert("Failed to add purchase. Please try again later.");
    }
  })
}
  
      all_products(){
    this.productService.getAllProducts().subscribe({
      next:(res)=>{
        this.Products=res;
       console.log(this.Products);

      },
      error:(err)=>{
        console.log(err);
      }
    })}

}
