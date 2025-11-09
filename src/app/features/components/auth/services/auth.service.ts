import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { inject } from '@angular/core/primitives/di';
import { environment } from '../../../../../environments/environment.development';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  registerForm(data: object) {
    return this.httpClient.post(environment.baseUrl + 'users/signup', data);
  }

  loginForm(body: object) {
    return this.httpClient.post(environment.baseUrl + 'users/signin', body);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  changePassword(body: object) {
    return this.httpClient.patch(environment.baseUrl + 'users/change-password', body);
  }
}
