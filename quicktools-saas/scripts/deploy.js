#!/usr/bin/env node

/**
 * QuickTools SaaS - One-Command Deploy Helper
 * Run this script to get deployment options
 */

const { execSync } = require('child_process');

console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║   🚀 QuickTools SaaS - Deployment Options                    ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

Choose your deployment platform:

┌─────────────────────────────────────────────────────────────┐
│ 1. VERCEL (Recommended - Free Tier)                         │
│                                                             │
│    Steps:                                                   │
│    a) Push this code to GitHub                              │
│    b) Go to vercel.com/new                                  │
│    c) Import your repository                                │
│    d) Add environment variables                             │
│    e) Click Deploy                                          │
│                                                             │
│    Or use CLI:                                              │
│    $ npm i -g vercel && vercel                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 2. RAILWAY (~$5/month)                                      │
│                                                             │
│    $ npm i -g @railway/cli                                  │
│    $ railway login                                          │
│    $ railway init                                           │
│    $ railway up                                             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 3. LOCAL DEVELOPMENT                                        │
│                                                             │
│    $ npm install                                            │
│    $ npm run setup                                          │
│    $ npm run dev                                            │
│                                                             │
│    Then open http://localhost:3000                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ 4. DOCKER                                                   │
│                                                             │
│    $ docker build -t quicktools .                           │
│    $ docker run -p 3000:3000 quicktools                     │
└─────────────────────────────────────────────────────────────┘

📖 For detailed instructions, see DEPLOYMENT.md

💡 Quick Tips:
   - Free tier on Vercel handles ~100K requests/month
   - Set up Stripe to accept payments ($9.99/month premium)
   - 100 paying users = $1,000/month revenue

Need help? Check DEPLOYMENT.md or the README.
`);
