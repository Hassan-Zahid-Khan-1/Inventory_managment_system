import { NgModule, signal } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { IndexComponent } from './index/index.component';
import { UserLoginComponent } from './user-login/user-login.component';
import { UserSignupComponent } from './user-signup/user-signup.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductsComponent } from './products/products.component';
import { SalesComponent } from './sales/sales.component';
import { PurchasesComponent } from './purchases/purchases.component';
import { NewProductComponent } from './new-product/new-product.component';
import { CategoryComponent } from './category/category.component';
import { NewCategoryComponent } from './new-category/new-category.component';
import { NewSaleComponent } from './new-sale/new-sale.component';
import { NewPurchaseComponent } from './new-purchase/new-purchase.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {path:'' , component: IndexComponent},
  // { path: 'login', component: UserLoginComponent },
  // { path: 'signup', component: UserSignupComponent },
  {path: 'dashboard', component:DashboardComponent, canActivate: [AuthGuard]},
  {path: 'products' , component:ProductsComponent , canActivate: [AuthGuard]},
  {path: 'sales', component:SalesComponent , canActivate: [AuthGuard]},
  {path: 'purchase', component:PurchasesComponent , canActivate: [AuthGuard]},
  {path:'new', component:NewProductComponent , canActivate: [AuthGuard]},
  {path:'category',component:CategoryComponent , canActivate: [AuthGuard]},
  {path:'new_category',component:NewCategoryComponent , canActivate: [AuthGuard]},
   {path:'new_sale',component:NewSaleComponent , canActivate: [AuthGuard]},
  {path:'new_purchase',component:NewPurchaseComponent , canActivate: [AuthGuard]}, 
  {path:'home' , component:IndexComponent},
  


  {path:'login' ,component:LoginComponent },
  {path:'signup' ,component:SignupComponent}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

   
 }
