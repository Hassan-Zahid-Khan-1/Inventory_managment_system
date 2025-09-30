import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { SignupComponent } from './signup/signup.component';
import { HttpClientModule } from '@angular/common/http';
import { LoginComponent } from './login/login.component';
import { IndexComponent } from './index/index.component';
import { UserSignupComponent } from './user-signup/user-signup.component';
import { UserLoginComponent } from './user-login/user-login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductsComponent } from './products/products.component';
import { SalesComponent } from './sales/sales.component';
import { PurchasesComponent } from './purchases/purchases.component';
import { NewProductComponent } from './new-product/new-product.component';
import { CategoryComponent } from './category/category.component';
import { NewCategoryComponent } from './new-category/new-category.component';
import { NewSaleComponent } from './new-sale/new-sale.component';
import { UserComponent } from './user/user.component';
import { NewPurchaseComponent } from './new-purchase/new-purchase.component';


@NgModule({
  declarations: [
    AppComponent,
   
    SignupComponent,
        LoginComponent,
        IndexComponent,
        UserSignupComponent,
        UserLoginComponent,
        DashboardComponent,
        ProductsComponent,
        SalesComponent,
        PurchasesComponent,
        NewProductComponent,
        CategoryComponent,
        NewCategoryComponent,
        NewSaleComponent,
        UserComponent,
        NewPurchaseComponent,
      
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,FormsModule,HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
