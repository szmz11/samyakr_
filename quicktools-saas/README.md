# QuickTools SaaS

A complete, ready-to-deploy SaaS application for online PDF, Image, and Text tools. Built to generate passive income with a freemium model.

## Features

### PDF Tools
- **Merge PDF** - Combine multiple PDFs into one
- **Split PDF** - Extract specific pages
- **Compress PDF** - Reduce file size

### Image Tools
- **Resize Image** - Change dimensions
- **Compress Image** - Reduce file size
- **Convert Format** - JPG, PNG, WebP conversion

### Text Tools
- **Word Counter** - Count words, characters, reading time
- **Case Converter** - Transform text case
- **Lorem Generator** - Generate placeholder text

### Business Features
- User authentication (signup/login)
- Freemium model with usage limits
- Stripe payment integration
- Premium subscription ($9.99/month)

## Quick Start

### One-Command Setup

```bash
# Clone and enter directory
cd quicktools-saas

# Install dependencies
npm install

# Run setup wizard
npm run setup

# Start the app
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Production

### Option 1: Vercel (Free)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables
5. Deploy

### Option 2: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Environment Variables

Create a `.env.local` file (or run `npm run setup`):

```env
NEXT_PUBLIC_BASE_URL=https://your-domain.com
JWT_SECRET=your-random-secret-key
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxx
STRIPE_PRICE_ID=price_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
```

## Setting Up Payments

1. Create account at [stripe.com](https://stripe.com)
2. Create a product "QuickTools Premium" at $9.99/month
3. Copy API keys and Price ID to environment variables
4. Set up webhook endpoint: `https://your-domain.com/api/stripe/webhook`

## Revenue Model

| Plan | Price | Features |
|------|-------|----------|
| Free | $0 | 2-5 uses per tool per day |
| Premium | $9.99/mo | Unlimited access |

### Reaching $1,000/month

- Need ~100 paying subscribers
- With 5-10% conversion: need 1,000-2,000 users
- Achievable with basic SEO and content marketing

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **PDF Processing**: pdf-lib
- **Image Processing**: Sharp
- **Payments**: Stripe
- **Auth**: JWT (custom)
- **Database**: JSON files (upgradable)

## Project Structure

```
quicktools-saas/
├── pages/
│   ├── api/
│   │   ├── auth/          # Auth endpoints
│   │   ├── stripe/        # Payment endpoints
│   │   └── tools/         # Tool processing APIs
│   ├── tools/
│   │   ├── pdf/           # PDF tool pages
│   │   ├── image/         # Image tool pages
│   │   └── text/          # Text tool pages
│   ├── index.js           # Landing page
│   ├── pricing.js         # Pricing page
│   ├── dashboard.js       # User dashboard
│   └── ...
├── components/            # React components
├── lib/                   # Utility functions
├── data/                  # JSON database files
└── scripts/               # Setup/deploy scripts
```

## Customization

### Changing Prices
Edit the pricing in:
- `pages/pricing.js` - Display prices
- Stripe Dashboard - Actual subscription price

### Adding Tools
1. Create API endpoint in `pages/api/tools/`
2. Create page in `pages/tools/[category]/`
3. Add to navigation in `components/Layout.js`

### Changing Usage Limits
Edit `lib/db.js`:
```javascript
export const LIMITS = {
  free: { pdfTools: 3, imageTools: 5, textTools: 10 },
  premium: { pdfTools: Infinity, imageTools: Infinity, textTools: Infinity },
};
```

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run setup    # Run setup wizard
npm run deploy   # Show deployment options
```

## License

MIT - Use freely for personal and commercial projects.

---

**Ready to make money?** Deploy now and start marketing! 🚀
