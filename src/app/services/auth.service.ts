import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface AppUser {
  id: string;
  name?: string;
  email: string;
  role?: 'admin' | 'user';
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:3000';
  private userSub = new BehaviorSubject<AppUser | null>(this.loadUser());
  user$ = this.userSub.asObservable();

  constructor(private http: HttpClient) {}

  private loadUser(): AppUser | null {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }

  private saveUser(user: AppUser) {
    localStorage.setItem('user', JSON.stringify(user));
    if (user.token) localStorage.setItem('token', user.token);
    this.userSub.next(user);
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.api}/login`, { email, password }).pipe(
      tap(res => {
        // supports responses:
        // { token, user: { id, email, role, name } } OR
        // { token, id, email, role, name }
        let user: AppUser;
        if (res.user) {
          user = { ...res.user, token: res.token ?? res.user.token };
        } else {
          user = {
            id: res.id,
            email: res.email,
            name: res.name,
            role: res.role,
            token: res.token
          };
        }
        this.saveUser(user);
      })
    );
  }

  register(name: string, email: string, password: string) {
    return this.http.post<any>(`${this.api}/register`, { name, email, password }).pipe(
      tap(res => {
        // reuse same save logic if register returns user+token
        if (res) {
          if (res.user || res.token) {
            const u = res.user ? { ...res.user, token: res.token } : { id: res.id, email: res.email, role: res.role, name: res.name, token: res.token };
            this.saveUser(u);
          }
        }
      })
    );
  }

  isLoggedIn(): boolean {
    return !!this.userSub.value;
  }

  isAdmin(): boolean {
    return this.userSub.value?.role === 'admin';
  }

  getToken(): string {
    return this.userSub.value?.token ?? localStorage.getItem('token') ?? '';
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    this.userSub.next(null);
  }
}
