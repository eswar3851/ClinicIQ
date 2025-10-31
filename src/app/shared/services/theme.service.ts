import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type ThemeName = 'blue' | 'red' | 'purple';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'cliniciq_theme';
  private theme$ = new BehaviorSubject<ThemeName>(this.getStoredTheme());

  constructor() {
    this.applyTheme(this.theme$.value);
  }

  getTheme(): Observable<ThemeName> {
    return this.theme$.asObservable();
  }

  setTheme(theme: ThemeName): void {
    this.theme$.next(theme);
    this.applyTheme(theme);
    try {
      localStorage.setItem(this.storageKey, theme);
    } catch (e) {
      console.warn('Failed to save theme to localStorage', e);
    }
  }

  private getStoredTheme(): ThemeName {
    try {
      const stored = localStorage.getItem(this.storageKey) as ThemeName | null;
      if (stored === 'red' || stored === 'purple' || stored === 'blue') {
        return stored;
      }
    } catch (e) {
      console.warn('Failed to read theme from localStorage', e);
    }
    return 'blue';
  }

  private applyTheme(theme: ThemeName): void {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

