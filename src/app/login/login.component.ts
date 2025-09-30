// import { SignupService } from '../services/signup.service';
import { LoginService}  from '../login_services/login.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LocalStorageService } from '../services/local-storage.service';




@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})


export class LoginComponent {
  user = {
    username: '',
    email: '',
    password: ''
  };

   constructor(private loginservices: LoginService ,private router:Router ,private LocalStorageService:LocalStorageService) {}

  onSubmit() {
   console.log(this.user);
    this.user_login();
     }

    user_login() {
    this.loginservices.login(this.user).subscribe({
      next: (res) => {
        this.LocalStorageService.setToken(res.token);  
        this.LocalStorageService.setUsername(res.username)
        console.log("Full response:", res);
        console.log("Token only:", res['token']);
        alert("User login successful");
        
        this.router.navigate(['/dashboard']);

       
        this.user = { username: '', email: '', password: '' };
      },
      error: (err) => {console.error(" Error occur:", err)
         alert("Invalid credentials");
         this.router.navigate([this.router.url]);
      }
      

    });
  }
   
  }

