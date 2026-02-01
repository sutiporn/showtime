import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  cards = [
    { title: 'Users', value: 1240 },
    { title: 'Orders', value: 320 },
    { title: 'Revenue', value: '$9,500' },
    { title: 'Errors', value: 2 }
  ];
}
