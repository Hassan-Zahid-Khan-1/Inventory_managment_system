import { Component, AfterViewInit } from '@angular/core';
declare const lucide: any;

@Component({
  selector: 'app-user-signup',
  templateUrl: './user-signup.component.html',
  styleUrls: ['./user-signup.component.css']
 
})
export class   UserSignupComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }
}
