# Deployment Guide

This guide covers deploying EcoTrack to various platforms.

## Table of Contents

1. [Vercel Deployment](#vercel-deployment)
2. [Netlify Deployment](#netlify-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Railway Deployment](#railway-deployment)
5. [Environment Variables](#environment-variables)

## Vercel Deployment

### Option 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Configure project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy"

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts and add environment variables when asked.

## Netlify Deployment

### Option 1: Drag and Drop

1. Build locally: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deploy area

### Option 2: GitHub Integration

1. Push code to GitHub
2. Sign in to Netlify
3. Click "New site from Git"
4. Choose your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy site"

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
netlify deploy --prod
```

## Docker Deployment

### Build and Run Locally

```bash
docker build -t ecotrack .
docker run -p 3000:80 ecotrack
```

Access at `http://localhost:3000`

### Using Docker Compose

```bash
docker-compose up -d
```

### Deploy to Cloud

#### Google Cloud Run

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/ecotrack
gcloud run deploy ecotrack --image gcr.io/YOUR_PROJECT_ID/ecotrack --platform managed
```

#### AWS ECS

```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com
docker build -t ecotrack .
docker tag ecotrack:latest YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/ecotrack:latest
docker push YOUR_ACCOUNT.dkr.ecr.us-east-1.amazonaws.com/ecotrack:latest
```

Then create an ECS service using the AWS Console.

## Railway Deployment

1. Sign in to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will auto-detect Vite
6. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
7. Click "Deploy"

## Environment Variables

### Required Variables

All deployments require these environment variables:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Getting Supabase Credentials

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your project
3. Click "Settings" → "API"
4. Copy:
   - **URL** as `VITE_SUPABASE_URL`
   - **anon public** key as `VITE_SUPABASE_ANON_KEY`

## Custom Domain

### Vercel

1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### Netlify

1. Go to "Domain settings"
2. Add custom domain
3. Update DNS records

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build
```

## Performance Optimization

### Before Deployment

1. **Optimize images**: Use WebP format and compress
2. **Code splitting**: Already configured with Vite
3. **Remove console logs**:
   ```bash
   npm install -D vite-plugin-remove-console
   ```
4. **Enable gzip**: Already configured in nginx.conf

### After Deployment

1. Set up CDN (Vercel/Netlify handle this automatically)
2. Enable caching headers (configured in nginx.conf)
3. Monitor with Vercel Analytics or Google Analytics

## SSL/HTTPS

All recommended platforms (Vercel, Netlify, Railway) provide free SSL certificates automatically.

For custom deployments:

```bash
certbot --nginx -d yourdomain.com
```

## Monitoring

### Recommended Tools

- **Vercel Analytics**: Built-in with Vercel
- **Google Analytics**: Add to index.html
- **Sentry**: For error tracking
- **Uptime Robot**: For availability monitoring

## Troubleshooting

### Build Fails

1. Check Node version (18+)
2. Clear cache: `rm -rf node_modules package-lock.json && npm install`
3. Check environment variables are set

### Supabase Connection Issues

1. Verify environment variables are correct
2. Check Supabase project is not paused
3. Verify CORS settings in Supabase

### 404 on Routes

Ensure your platform is configured for SPA routing:

**Vercel**: Already handled
**Netlify**: Add `_redirects` file:
```
/*    /index.html   200
```

### Slow Performance

1. Enable CDN
2. Optimize images
3. Check bundle size: `npm run build -- --mode analyze`

## Security Checklist

- [ ] Environment variables are not committed to Git
- [ ] HTTPS is enabled
- [ ] Supabase RLS policies are configured
- [ ] CORS is properly configured
- [ ] Regular dependency updates with `npm audit`

## Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [answers.netlify.com](https://answers.netlify.com)
- Supabase: [supabase.com/docs](https://supabase.com/docs)

---

**Next Steps**: After deployment, test the application thoroughly and monitor for any issues.
