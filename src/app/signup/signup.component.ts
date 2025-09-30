import { SignupService } from '../services/signup.service';
import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})


export class SignupComponent {
  user = {
    username: '',
    email: '',
    password: ''
  };

   constructor(private signupservices: SignupService , private router:Router) {}

  onSubmit() {
   console.log(this.user);
    this.addStudent();
     }

    addStudent() {
    this.signupservices.signup(this.user).subscribe({
      next: () => {
        alert("User registered");
        this.router.navigate(['/login']);

        // reset the form after successful submit
        this.user = { username: '', email: '', password: '' };
      },
      error: (err) =>{ console.error(" Error occur:", err)
        alert("Username or email already exists");
        this.router.navigate([this.router.url]);
      }
    });
  }
   
  }

