import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from './../../../environments/environment';

export interface LoginRequest {
  username: string;
  password: string;
  remember: boolean;
}

export interface LoginResponse {
  token: string;
  username: string;
  role: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private http = inject(HttpClient);
  // private authUrl = `${environment.apiUrl}/auth/`;
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  isLoggedIn$ = this.loggedIn.asObservable();

  private hasToken(): boolean {
    return !!localStorage.getItem('jwt');
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    console.log('Login request data:', data);
    return this.http
      .post<LoginResponse>(
        `${environment.apiUrl}/auth/login`,
        data
      )
      .pipe(

        tap(res => {
      
            localStorage.setItem('jwt', res.token);
            localStorage.setItem('username', res.username);
            localStorage.setItem('role', res.role);
          

              this.loggedIn.next(true);

        })

      );

  }
  setLogin(res: LoginResponse) {
  // localStorage.setItem('jwt', res.token);
  // localStorage.setItem('username', res.username);
  // localStorage.setItem('role', res.role);

  this.loggedIn.next(true);
}
// setLogin(response: LoginResponse, remember: boolean) {

//   if (remember) {
//     localStorage.setItem('jwt', response.token);
//     localStorage.setItem('username', response.username);
//   } else {
//     sessionStorage.setItem('jwt', response.token);
//     sessionStorage.setItem('username', response.username);
//   }

//   this.loggedIn.next(true);
// }
  logout() {

    localStorage.removeItem('jwt');
    localStorage.removeItem('username');
    localStorage.removeItem('role');

    this.loggedIn.next(false);

  }

  getToken(): string {

    return localStorage.getItem('jwt') ?? '';

  }

  getUsername(): string {

    return localStorage.getItem('username') ?? '';

  }
  getRole(): string {

    return localStorage.getItem('role') ?? '';

  }

  isLoggedIn(): boolean {

    return this.hasToken();

  }
  

}
