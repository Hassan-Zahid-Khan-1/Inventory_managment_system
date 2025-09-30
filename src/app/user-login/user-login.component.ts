import { Component, AfterViewInit } from '@angular/core';
declare const lucide: any;

@Component({
  selector: 'app-user-login',
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.css']
})
export class UserLoginComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }
}
