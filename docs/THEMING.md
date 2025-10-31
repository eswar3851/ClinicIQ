# Theme Customization

## Available Themes

ClinicIQ comes with three pre-built themes:
- **Blue** (Default)
- **Red**
- **Purple**

## Theme Structure

Themes are implemented using CSS custom properties (variables) defined in `src/styles.scss`:

\`\`\`scss
:root {
  --color-primary: #3b82f6;  // Blue theme
  --color-primary-600: #2563eb;
  // ... more variables
}

[data-theme="red"] {
  --color-primary: #ef4444;  // Red theme
  // ... more variables
}

[data-theme="purple"] {
  --color-primary: #8b5cf6;  // Purple theme
  // ... more variables
}
\`\`\`

## Creating a Custom Theme

1. **Add Theme Variables**
   Edit `src/styles.scss` and add your theme:

   \`\`\`scss
   [data-theme="your-theme"] {
     --color-primary: #your-color;
     --color-primary-600: #your-darker-color;
     // ... define all color variables
   }
   \`\`\`

2. **Update Theme Service**
   Edit `src/app/shared/services/theme.service.ts`:

   \`\`\`typescript
   export type ThemeName = 'blue' | 'red' | 'purple' | 'your-theme';
   \`\`\`

3. **Update Theme Switcher**
   Edit `src/app/shared/components/theme-switcher/theme-switcher.component.ts`:

   \`\`\`typescript
   themes: ThemeName[] = ['blue', 'red', 'purple', 'your-theme'];
   \`\`\`

4. **Add Theme Button Color**
   Update the `getDotClass` method to include your theme's button color.

## Color Variables

Each theme should define:
- `--color-primary` (50-900 shades)
- `--color-accent`
- `--color-card`
- `--color-bg`
- `--color-text`

## Tailwind Integration

Colors are mapped to Tailwind classes via `tailwind.config.js`:
\`\`\`js
colors: {
  primary: 'var(--color-primary)',
  // ...
}
\`\`\`

