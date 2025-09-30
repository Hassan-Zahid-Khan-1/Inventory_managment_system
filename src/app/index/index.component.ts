import { Component, AfterViewInit } from '@angular/core';
declare const lucide: any;

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    lucide.createIcons(); // parse all <i data-lucide="...">
  }
}
