# Installation & Build Guide

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

## Installation Steps

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Development Server**
   \`\`\`bash
   npm start
   # or
   npm run dev
   \`\`\`
   Navigate to `http://localhost:4200/`

3. **Production Build**
   \`\`\`bash
   npm run build
   \`\`\`
   The build artifacts will be stored in the `dist/cliniciq-new` directory.

4. **Preview Production Build**
   \`\`\`bash
   npm run preview
   \`\`\`

## Demo Credentials

- **Admin**: admin@cliniciq.com / admin123
- **Patient**: patient@cliniciq.com / patient123

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change port: `ng serve --port 4201`

2. **Module Not Found Errors**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

3. **Build Errors**
   - Ensure all dependencies are installed
   - Check TypeScript version compatibility

