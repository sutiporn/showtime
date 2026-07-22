import { Component, EventEmitter, inject, Output } from '@angular/core';
import { LoginDialog } from '../../shared/login-dialog/login-dialog';
import { MatDialog } from '@angular/material/dialog';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-top-bar',
  standalone: false,
  templateUrl: './top-bar.html',
  styleUrl: './top-bar.css',
})
export class TopBar {
  private router = inject(Router);
  private auth = inject(Auth);
  constructor(private dialog: MatDialog) { }

  isLoggedIn$ = this.auth.isLoggedIn$;
  username = "";
    @Output()  menuClick = new EventEmitter<void>();

  toggleSidenav() {
    this.menuClick.emit();
  }
  ngOnInit() {

    this.username = this.auth.getUsername();

  }
  // toggleSidenav() {
  //   // เชื่อมกับ MatSidenav ใน layout หลัก
  //    this.sidenav.toggle();
  //   console.log('toggle sidenav');
  // }

  logout() {

    this.auth.logout();
    this.router.navigate(['/']);

  }
  openLoginDialog() {

    const dialogRef = this.dialog.open(LoginDialog, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        console.log('Login successful:', result);
        // this.auth.setLogin(result);   // อัปเดตสถานะตรงนี้
        // this.loggedIn.next(true);
        // this.isLoggedIn$ = this.auth.isLoggedIn$;
      }

    });

  }
}
