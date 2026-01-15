# QuickTools SaaS - Deployment Guide

## Quick Start (One-Command Deploy)

### Option 1: Deploy to Vercel (Recommended - Free Tier Available)

1. **Fork or push this repository to GitHub**

2. **Deploy with one click:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables (see below)
   - Click "Deploy"

3. **That's it!** Your app will be live in ~2 minutes.

### Option 2: Deploy to Railway (Simple, $5/month)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway init
railway up
```

### Option 3: Deploy to DigitalOcean App Platform

1. Create account at [digitalocean.com](https://digitalocean.com)
2. Go to App Platform
3. Connect your GitHub repo
4. Select Node.js
5. Add environment variables
6. Deploy

---

## Environment Variables

Set these in your hosting platform:

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_BASE_URL` | Your app's URL (e.g., `https://yourapp.vercel.app`) | Yes |
| `JWT_SECRET` | Random string for auth tokens | Yes |
| `STRIPE_SECRET_KEY` | From Stripe Dashboard | For payments |
| `STRIPE_PUBLISHABLE_KEY` | From Stripe Dashboard | For payments |
| `STRIPE_PRICE_ID` | Your subscription price ID | For payments |
| `STRIPE_WEBHOOK_SECRET` | From Stripe Dashboard | For payments |

---

## Setting Up Stripe Payments

### Step 1: Create a Stripe Account
1. Go to [stripe.com](https://stripe.com) and sign up
2. Complete account verification

### Step 2: Create Your Product
1. Go to [Stripe Dashboard > Products](https://dashboard.stripe.com/products)
2. Click "Add Product"
3. Name: "QuickTools Premium"
4. Price: $9.99/month (or your preferred price)
5. Billing period: Monthly
6. Click "Save Product"
7. Copy the **Price ID** (starts with `price_`)

### Step 3: Get Your API Keys
1. Go to [Stripe Dashboard > API Keys](https://dashboard.stripe.com/apikeys)
2. Copy the "Publishable key" (starts with `pk_`)
3. Copy the "Secret key" (starts with `sk_`)

### Step 4: Set Up Webhooks (for production)
1. Go to [Stripe Dashboard > Webhooks](https://dashboard.stripe.com/webhooks)
2. Click "Add endpoint"
3. URL: `https://yourapp.com/api/stripe/webhook`
4. Events to listen for:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Copy the "Signing secret" (starts with `whsec_`)

---

## Revenue Projections

### Pricing Strategy
- **Free Tier**: 2-5 uses per tool per day (attracts users)
- **Premium**: $9.99/month for unlimited access

### Realistic Projections

| Users | Free Users (90%) | Premium (10%) | Monthly Revenue |
|-------|-----------------|---------------|-----------------|
| 100 | 90 | 10 | $100 |
| 500 | 450 | 50 | $500 |
| 1000 | 900 | 100 | $1,000 |
| 2000 | 1800 | 200 | $2,000 |

### How to Reach $1,000/month
You need approximately **100 paying subscribers** at $9.99/month.

With a typical 5-10% conversion rate, you need:
- 1,000-2,000 active monthly users
- This is achievable with basic SEO and marketing

---

## Marketing Tips (Free)

### 1. SEO Optimization
The app is already optimized for search engines. Key pages will rank for:
- "merge pdf online free"
- "compress image online"
- "word counter tool"

### 2. Submit to Directories
- [Product Hunt](https://producthunt.com)
- [AlternativeTo](https://alternativeto.net)
- [SaaSHub](https://saashub.com)

### 3. Share on Forums
- Reddit (r/webdev, r/SideProject, r/Entrepreneur)
- Hacker News
- Indie Hackers

### 4. Create Tutorials
- Write blog posts about PDF manipulation
- Create YouTube tutorials
- Answer questions on Stack Overflow

---

## Maintenance

### Updating the App
```bash
git pull origin main
npm install
npm run build
# Vercel/Railway auto-deploy on git push
```

### Monitoring
- Use Vercel/Railway built-in analytics
- Set up Stripe Dashboard alerts for payments

### Backup
The app uses a simple JSON database. Back up the `data/` folder regularly.

---

## Upgrading to a Real Database

For higher traffic, upgrade to PostgreSQL or MongoDB:

1. Set up database (e.g., Supabase, PlanetScale, MongoDB Atlas)
2. Update `lib/db.js` to use the database client
3. Migrate existing data

---

## Support

If you need help:
1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Check the [Stripe documentation](https://stripe.com/docs)
3. Search Stack Overflow

---

## License

This project is provided as-is for educational and commercial use.

Good luck with your SaaS business! 🚀
