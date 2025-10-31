# Deployment Instructions

## Vercel Deployment

1. **Install Vercel CLI**
   \`\`\`bash
   npm i -g vercel
   \`\`\`

2. **Build Configuration**
   Create `vercel.json`:
   \`\`\`json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist/cliniciq-new/browser",
     "framework": "angular",
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ]
   }
   \`\`\`

3. **Deploy**
   \`\`\`bash
   vercel
   \`\`\`

> **Live Demo:** https://clinic-iq.vercel.app/

## Netlify Deployment

1. **Build Configuration**
   Create `netlify.toml`:
   \`\`\`toml
   [build]
     command = "npm run build"
     publish = "dist/cliniciq-new/browser"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   \`\`\`

2. **Deploy via Netlify Dashboard**
   - Connect your repository
   - Set build command: `npm run build`
   - Set publish directory: `dist/cliniciq-new/browser`

## Environment Variables

Create `.env` for different environments:

\`\`\`
API_URL=https://api.yoursite.com
ENVIRONMENT=production
\`\`\`

## Production Optimizations

1. **Enable AOT Compilation** (Default in Angular)
2. **Minify and Bundle** (Automatic with `ng build --configuration production`)
3. **Enable Gzip Compression** (Server configuration)
4. **Configure CDN** for static assets
5. **Enable HTTPS** for security

## Build Commands

- Development: `npm start`
- Production: `npm run build`
- Preview: `npm run preview`

## Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Ensure all dependencies installed
- Clear cache: `rm -rf node_modules .angular/cache`

### Routing Issues
- Ensure server is configured for SPA routing (redirect all routes to index.html)
- Check base href in `index.html`

### Performance
- Enable lazy loading (already implemented)
- Optimize images
- Use production build with optimizations enabled
