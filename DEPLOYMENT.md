# Complete Deployment Guide

This guide walks you through deploying the Multi-Vendor E-Commerce Platform to GitHub and Vercel.

## Step 1: Prepare Your Project for GitHub

### 1.1 Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Multi-vendor e-commerce platform"
```

### 1.2 Create GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Create a new repository (e.g., `ecommerce-platform`)
3. **Do NOT** initialize with README (we already have one)
4. Copy the commands to push existing repository

### 1.3 Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/yourusername/ecommerce-platform.git
git push -u origin main
```

**Verify:** Check your GitHub repo at `https://github.com/yourusername/ecommerce-platform`

---

## Step 2: Set Up Database (Required for Deployment)

Since Vercel is serverless, you **cannot use local databases**. You must use a cloud PostgreSQL service.

### 2.1 Create Neon Database (Recommended)

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy the connection string that looks like:
   ```
   postgresql://username:password@host/database
   ```
4. Save this as your `DATABASE_URL` - you'll need it in Vercel

### 2.2 Test Connection Locally (Optional)
```bash
# Update .env.local with Neon connection string
npm run db:push
```

---

## Step 3: Deploy to Vercel

### 3.1 Connect Vercel to Your GitHub Repository

1. Go to [vercel.com](https://vercel.com) and sign up (can use GitHub login)
2. Click **"New Project"** or **"Add New..."** → **"Project"**
3. Select **"Import Git Repository"**
4. Find your GitHub repository (`ecommerce-platform`)
5. Click **"Import"**

### 3.2 Configure Environment Variables

**CRITICAL:** This is the most important step. Vercel needs all your secrets.

In Vercel Dashboard:
1. Go to **Settings** → **Environment Variables**
2. Add each variable individually:

**Database** (Required)
```
DATABASE_URL = postgresql://user:password@host/database
```

If you don't have `DATABASE_URL`, add individual connection variables:
```
PGHOST = your-database-host
PGPORT = 5432
PGUSER = postgres
PGPASSWORD = your-password
PGDATABASE = ecommerce
```

**Authentication** (Required)
```
REPL_ID = your-replit-project-id
ISSUER_URL = https://replit.com/oidc
SESSION_SECRET = (generate: openssl rand -base64 32)
```

**Payment** (Required)
```
PAYPAL_CLIENT_ID = your-paypal-client-id
PAYPAL_CLIENT_SECRET = your-paypal-client-secret
```

**How to get PayPal credentials:**
1. Go to [developer.paypal.com](https://developer.paypal.com)
2. Sign in or create account
3. Go to "Sandbox" → "Accounts" or "Apps & Credentials"
4. Copy Client ID and Secret for your app

**3.3 Configure Build Settings**

In Vercel Dashboard → Settings → Build & Development Settings:
```
Build Command:     npm run build
Output Directory:  dist
Install Command:   npm install
```

### 3.4 Deploy

1. Click **"Deploy"** button
2. Wait for build to complete (takes 2-3 minutes)
3. Once complete, you'll see a success message with your live URL

**Your app is now live at:** `https://your-project.vercel.app`

---

## Step 4: Verify Deployment

### 4.1 Test Your Live App
1. Open your Vercel URL
2. You should see the landing page
3. Try creating a product (you may need to log in first)

### 4.2 Debug Deployment Issues

**Build failed?**
- Go to Vercel Dashboard → Deployments → Click failed deployment
- Check build logs at the bottom
- Common issues:
  - Missing environment variables (add to Vercel)
  - Database connection error (check DATABASE_URL)
  - Port binding issue (Vercel handles ports automatically)

**App loads but shows errors?**
- Open browser Developer Tools (F12)
- Check Console tab for JavaScript errors
- Check Network tab to see failed API calls

**Database error?**
- Verify DATABASE_URL in Vercel settings
- Test connection locally: `npm run db:push`
- Ensure Neon firewall allows Vercel IP (usually automatic)

---

## Step 5: Set Up Continuous Deployment

Vercel automatically deploys when you push to `main` branch. No additional setup needed!

### Automatic Deployment Flow:
```
git push → GitHub → Vercel detects change → Auto-build & deploy
```

To disable auto-deploy:
1. Vercel Dashboard → Settings → Git
2. Uncheck "Automatically deploy when you push to main"

---

## Step 6: Monitor Your Live App

### 6.1 View Logs
```bash
# See real-time logs from Vercel
vercel logs ecommerce-platform.vercel.app
```

Or use Vercel Dashboard → Functions → View logs

### 6.2 Check Performance
```bash
# Run Lighthouse audit
vercel analytics run ecommerce-platform.vercel.app
```

---

## Step 7: Custom Domain (Optional)

To use your own domain instead of `vercel.app`:

1. Vercel Dashboard → Settings → Domains
2. Enter your domain (e.g., `myecommerce.com`)
3. Follow DNS configuration instructions
4. Usually takes 5-15 minutes to propagate

---

## Troubleshooting Deployment

### Issue: "Build failed - command npm run build exited with 1"
**Solution:** 
- Check build logs in Vercel
- Ensure all environment variables are set
- Test build locally: `npm run build`

### Issue: "500 Internal Server Error"
**Solution:**
- Check Vercel logs: `vercel logs ecommerce-platform.vercel.app`
- Verify DATABASE_URL is correct
- Check PayPal credentials are valid

### Issue: "Connection pool error from database"
**Solution:**
- Neon might have connection limits
- Increase connection pool in Neon settings
- Or upgrade Neon plan

### Issue: "Static assets returning 404"
**Solution:**
- Ensure `vite.config.ts` is properly configured
- Check that `dist/` folder exists after build
- Verify `outputDirectory` in `vercel.json` is correct

---

## Making Updates After Deployment

### Process:
```bash
# 1. Make code changes
# 2. Test locally: npm run dev
# 3. Commit changes
git add .
git commit -m "Description of changes"

# 4. Push to GitHub
git push origin main

# 5. Vercel automatically deploys!
# Check Vercel Dashboard → Deployments to monitor build
```

---

## Rollback to Previous Deployment

If something goes wrong after deployment:

1. Vercel Dashboard → Deployments
2. Find previous working deployment
3. Click the deployment → Click "..." menu → "Promote to Production"

---

## Production Checklist

Before considering your app "production-ready":

- [ ] All environment variables configured in Vercel
- [ ] Database connection tested and working
- [ ] PayPal sandbox credentials set up correctly
- [ ] SSL certificate active (Vercel provides automatic HTTPS)
- [ ] Custom domain configured (optional)
- [ ] Monitoring/alerts set up (optional)
- [ ] Backup strategy for database established
- [ ] Error logging configured (optional: Sentry, LogRocket, etc.)

---

## Security Best Practices

1. **Never commit `.env` file** - Use Vercel secrets only
2. **Use strong SESSION_SECRET** - Generate with: `openssl rand -base64 32`
3. **Enable branch protection** on GitHub
   - Require code review before merge to main
   - Require status checks to pass before merge
4. **Use HTTPS only** - Vercel provides this automatically
5. **Regular updates** - Update dependencies: `npm update`
6. **Monitor logs** - Check Vercel logs regularly for errors

---

## Support Resources

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Neon Docs:** [neon.tech/docs](https://neon.tech/docs)
- **PayPal API:** [developer.paypal.com](https://developer.paypal.com)
- **GitHub Help:** [docs.github.com](https://docs.github.com)

---

## Next Steps

After deployment:
1. Share your live URL with users
2. Gather feedback and iterate
3. Monitor analytics and logs
4. Plan for scaling (database upgrades, caching, CDN)
5. Consider adding CI/CD checks (tests, linting)

**Congratulations! Your e-commerce platform is now live! 🚀**
