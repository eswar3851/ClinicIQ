import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'patient';
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser$ = new BehaviorSubject<User | null>(this.getStoredUser());
  private readonly storageKey = 'cliniciq_user';

  // Mock users for demo
  private mockUsers: User[] = [
    { id: '1', email: 'admin@cliniciq.com', role: 'admin', name: 'Admin User' },
    { id: '2', email: 'patient@cliniciq.com', role: 'patient', name: 'John Doe' }
  ];

  constructor(private router: Router) {
    if (this.currentUser$.value) {
      this.router.navigate([`/${this.currentUser$.value.role}`]);
    }
  }

  login(email: string, password: string): Observable<boolean> {
    // Mock authentication - in production, call your API
    const user = this.mockUsers.find(u => u.email === email);
    
    return new Observable(observer => {
      setTimeout(() => {
        if (user && password === (user.role === 'admin' ? 'admin123' : 'patient123')) {
          this.currentUser$.next(user);
          try {
            localStorage.setItem(this.storageKey, JSON.stringify(user));
          } catch (e) {
            console.warn('Failed to save user to localStorage', e);
          }
          this.router.navigate([`/${user.role}`]);
          observer.next(true);
        } else {
          observer.next(false);
        }
        observer.complete();
      }, 500); // Simulate API delay
    });
  }

  logout(): void {
    this.currentUser$.next(null);
    try {
      localStorage.removeItem(this.storageKey);
    } catch (e) {
      console.warn('Failed to remove user from localStorage', e);
    }
    this.router.navigate(['/']);
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  isAuthenticated(): boolean {
    return this.currentUser$.value !== null;
  }

  hasRole(role: 'admin' | 'patient'): boolean {
    return this.currentUser$.value?.role === role;
  }

  private getStoredUser(): User | null {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored) as User;
      }
    } catch (e) {
      console.warn('Failed to read user from localStorage', e);
    }
    return null;
  }
}

