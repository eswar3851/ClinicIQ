import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService, ThemeName } from '../../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theme-switcher.component.html',
  styles: [`
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border-width: 0;
    }
  `]
})
export class ThemeSwitcherComponent {
  themes: ThemeName[] = ['blue', 'red', 'purple'];
  currentTheme: ThemeName = 'blue';

  constructor(private themeService: ThemeService) {
    this.themeService.getTheme().subscribe(theme => {
      this.currentTheme = theme;
    });
  }

  selectTheme(theme: ThemeName): void {
    this.themeService.setTheme(theme);
  }

  getDotClass(theme: ThemeName): string {
    const baseClasses = 'w-5 h-5 rounded-full';
    switch (theme) {
      case 'red':
        return `${baseClasses} bg-red-500`;
      case 'purple':
        return `${baseClasses} bg-purple-500`;
      default:
        return `${baseClasses} bg-blue-500`;
    }
  }
}

