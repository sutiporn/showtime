import { Component, inject, signal } from '@angular/core';
import { Auth } from './core/services/auth';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('showTime');
  private auth = inject(Auth);
  toggleSidenav() {
    // เชื่อมกับ MatSidenav ใน layout หลัก
    console.log('toggle sidenav');
  }
  username = this.auth.getUsername() || '';
  initials = this.getInitials(this.username);
  
  getInitials(name: string): string {

    if (!name) return '?';

    const parts = name.trim().split(/\s+/);

    if (parts.length === 1) {
      return parts[0].substring(0, 1).toUpperCase();
    }
    return (
      parts[0].substring(0, 1) +
      parts[1].substring(0, 1)
    ).toUpperCase();
  }
}
