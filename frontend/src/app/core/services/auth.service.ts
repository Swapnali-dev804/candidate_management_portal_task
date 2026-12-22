import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_URL } from './api.config';

export interface LoginResponse {
  success: boolean;
  token: string;
  user: { id: number; name: string; email: string; role: 'ADMIN' | 'RECRUITER' };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${API_URL}/auth/login`, data).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  getToken(): string | null { return localStorage.getItem('token'); }
  getUser(): LoginResponse['user'] | null {
    const value = localStorage.getItem('user');
    return value ? JSON.parse(value) : null;
  }
  isLoggedIn(): boolean { return !!this.getToken(); }
  logout(): void { localStorage.removeItem('token'); localStorage.removeItem('user'); }
}
