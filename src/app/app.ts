import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('showTime');
  toggleSidenav() {
    // เชื่อมกับ MatSidenav ใน layout หลัก
    console.log('toggle sidenav');
  }
}
