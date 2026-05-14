# Deployment Guide

## Quick Start (Recommended: Vercel)

Vercel offers free hosting with automatic deployments from GitHub.

### 1. Vercel Deployment (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign up (can use GitHub account)
2. Click "New Project"
3. Import your GitHub repository
4. Select the repository name
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

✅ Your app will be live in 1-2 minutes with a free `.vercel.app` domain.
✅ Every push to `main` will automatically deploy.

---

## Alternative Deployment Options

### 2. Netlify Deployment

1. Go to [netlify.com](https://netlify.com) and sign up
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub account
4. Select the repository
5. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

---

### 3. GitHub Pages Deployment

1. Create `.github/workflows/deploy.yml` with the workflow configuration
2. Go to repository Settings → Pages
3. Select "Deploy from a branch" → "gh-pages" branch
4. Your site deploys automatically on each push

---

### 4. Self-Hosted (VPS/Dedicated Server)

#### Using Nginx

1. **Build the app**:
```bash
npm run build
```

2. **Upload `dist` folder**:
```bash
scp -r dist/ user@yourserver.com:/var/www/no-lemon-auto-check/
```

3. **Configure Nginx**:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/no-lemon-auto-check;
    index index.html;
    
    location / {
        try_files $uri /index.html;
    }
    
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

4. **Enable HTTPS**:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

#### Using Docker

```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build -t no-lemon-auto-check .
docker run -d -p 80:80 no-lemon-auto-check
```

---

## Performance Optimizations

✅ **Already Configured:**
- Code splitting for vendor libraries
- Minified production builds
- CSS optimization

✅ **Additional Improvements:**
- Enable Gzip Compression (auto on Vercel/Netlify)
- Set Cache Headers for assets
- Use a CDN (Cloudflare, AWS CloudFront)

---

## Troubleshooting

### Build fails: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### App shows 404 after deployment
- Check that `dist/index.html` exists
- Ensure server is configured for SPA routing

### Styles not loading
- Clear browser cache: Ctrl+Shift+Delete
- Check that Tailwind CSS is building correctly

---

## Deployment Comparison

| Platform | Cost | Setup Time | Best For |
|----------|------|-----------|----------|
| **Vercel** | Free | 2 min | Fast, auto-scaling, best experience |
| **Netlify** | Free | 3 min | Easy CI/CD, great DX |
| **GitHub Pages** | Free | 5 min | Maximum privacy |
| **Self-hosted** | Varies | 30 min | Full control |

**Recommendation**: Start with **Vercel** for easiest setup and best performance.