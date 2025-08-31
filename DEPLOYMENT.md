# 🚀 Deployment Guide

This guide covers deploying RealtyPilot to popular hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] Project builds successfully (`npm run build`)
- [ ] All environment variables identified
- [ ] Database setup planned (Neon, Supabase, etc.)
- [ ] Email service configured (SendGrid account)
- [ ] Repository pushed to GitHub

## 🌐 Netlify Deployment

### Step 1: Prepare Repository
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### Step 2: Connect to Netlify
1. Go to [netlify.com](https://netlify.com) and sign in
2. Click **"New site from Git"**
3. Choose **GitHub** and authorize Netlify
4. Select your **RealtyPilot** repository
5. Configure build settings:
   - **Branch to deploy**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: (leave empty)

### Step 3: Environment Variables
In Netlify Dashboard → Site settings → Environment variables, add:

```env
DATABASE_URL=postgresql://username:password@host:5432/database
SENDGRID_API_KEY=SG.your_api_key_here
SESSION_SECRET=your_32_character_minimum_secret
NODE_ENV=production
```

### Step 4: Deploy
Click **"Deploy site"** - Netlify will automatically build and deploy your site.

### Step 5: Custom Domain (Optional)
- Go to Domain settings → Add custom domain
- Follow DNS configuration instructions

---

## 🔧 Render Deployment

### Step 1: Create Static Site
1. Go to [render.com](https://render.com) and sign in
2. Click **"New"** → **"Static Site"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `realtypilot`
   - **Branch**: `main`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

### Step 2: Environment Variables
In Render Dashboard → Environment tab, add the same variables as Netlify.

### Step 3: Deploy
Render will automatically build and deploy your site.

---

## 🗄️ Database Setup

### Option 1: Neon Database (Recommended)
1. Go to [console.neon.tech](https://console.neon.tech)
2. Create a new project
3. Copy the connection string
4. Add to `DATABASE_URL` environment variable
5. Run database migrations: `npm run db:push`

### Option 2: Supabase
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy connection string
5. Add to `DATABASE_URL` environment variable

### Option 3: Railway
1. Go to [railway.app](https://railway.app)
2. Create new project → Add PostgreSQL
3. Copy connection string from Variables tab
4. Add to `DATABASE_URL` environment variable

---

## 📧 Email Service Setup

### SendGrid Configuration
1. Create account at [sendgrid.com](https://sendgrid.com)
2. Go to Settings → API Keys
3. Create new API key with "Full Access"
4. Add to `SENDGRID_API_KEY` environment variable
5. Verify sender email in SendGrid dashboard

### Alternative: Resend
1. Create account at [resend.com](https://resend.com)
2. Get API key from dashboard
3. Update email service code to use Resend API

---

## 🔐 Environment Variables Reference

### Required Variables
```env
DATABASE_URL=postgresql://user:pass@host:5432/db
SESSION_SECRET=minimum_32_character_secure_random_string
NODE_ENV=production
```

### Optional Variables
```env
SENDGRID_API_KEY=SG.your_api_key_here
REPL_ID=your_auth_client_id
REPLIT_DOMAINS=your-domain.com
PORT=5000
```

### Generating Secure Session Secret
```bash
# Generate a secure 32-character secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🔄 Continuous Deployment

Both Netlify and Render support automatic deployments:

1. **Automatic Builds**: Every push to `main` branch triggers new deployment
2. **Preview Deployments**: Pull requests create preview deployments
3. **Rollback**: Easy rollback to previous deployments

### Branch Protection (Recommended)
Set up branch protection rules in GitHub:
- Require pull request reviews
- Require status checks to pass
- Restrict pushes to main branch

---

## 🧪 Testing Deployment

### Local Production Build
```bash
npm run build
npm run preview
```
Visit `http://localhost:4173` to test production build locally.

### Deployment Health Checks
After deployment, verify:
- [ ] Site loads correctly
- [ ] Lead form submits successfully
- [ ] Dashboard displays (if auth configured)
- [ ] Email notifications work (if SendGrid configured)
- [ ] All images and assets load
- [ ] Mobile responsiveness

---

## 🐛 Troubleshooting

### Build Failures
```bash
# Clear cache and rebuild
npm run clean
npm install
npm run build
```

### Environment Variable Issues
- Ensure all required variables are set
- Check for typos in variable names
- Verify database connection string format

### Database Connection Issues
- Verify DATABASE_URL format
- Check database server status
- Ensure IP whitelist includes deployment platform

### Email Issues
- Verify SendGrid API key is valid
- Check sender email verification
- Review SendGrid activity logs

---

## 📊 Performance Optimization

### Implemented Optimizations
- Code splitting with manual chunks
- CSS minification
- Asset optimization
- Gzip compression

### Additional Optimizations
```bash
# Update browserslist data
npx update-browserslist-db@latest

# Analyze bundle size
npm install -g vite-bundle-analyzer
npx vite-bundle-analyzer
```

---

## 🔒 Security Considerations

### Production Security Checklist
- [ ] Environment variables properly secured
- [ ] Database access restricted
- [ ] HTTPS enabled (automatic on Netlify/Render)
- [ ] Session secret is secure and unique
- [ ] API keys have minimal required permissions
- [ ] Error messages don't expose sensitive data

---

## 📈 Monitoring & Analytics

### Recommended Tools
- **Netlify Analytics**: Built-in analytics
- **Google Analytics**: Add tracking code
- **Sentry**: Error monitoring
- **LogRocket**: Session replay

### Performance Monitoring
- **Lighthouse**: Built into Chrome DevTools
- **Web Vitals**: Core web vitals monitoring
- **GTmetrix**: Performance analysis

---

## 🆘 Support

If you encounter deployment issues:

1. Check platform status pages:
   - [Netlify Status](https://netlifystatus.com)
   - [Render Status](https://status.render.com)

2. Review deployment logs in platform dashboard

3. Test locally with production build:
   ```bash
   npm run build && npm run preview
   ```

4. Check GitHub Issues for similar problems

---

**Happy Deploying! 🎉**
