# StackScan — AI supplement stack analyzer

A freemium micro-SaaS that analyzes supplement stacks using AI. Users input their supplements and goals, get free findings instantly, and can upgrade to unlock advanced insights for $9/mo.

## What's in this project

```
stackscan/
├── public/
│   └── index.html       # The full app (UI + client logic)
├── api/
│   ├── analyze.js       # Serverless function: AI analysis
│   └── checkout.js      # Serverless function: Stripe checkout
├── package.json
├── vercel.json          # Deployment config
├── .env.example         # Environment variable template
└── .gitignore
```

## Deployment — step by step

### 1. Prerequisites (one-time setup, ~20 minutes)

You'll need free accounts for:

- **GitHub** — host your code (github.com)
- **Vercel** — host the live app, free tier (vercel.com)
- **Anthropic** — AI API for the analysis (console.anthropic.com)
- **Stripe** — payment processing (stripe.com)

### 2. Get your API keys

**Anthropic API key:**
1. Go to console.anthropic.com → Settings → API Keys
2. Click "Create Key"
3. Copy it (starts with `sk-ant-...`)
4. Add $5–10 of credit under Billing — plenty for thousands of analyses

**Stripe setup:**
1. Go to dashboard.stripe.com
2. Create a product: Products → "+ Add product"
   - Name: "StackScan Pro"
   - Price: $9.00 / month (recurring)
   - Save
3. Copy the Price ID (looks like `price_1AbC...`) from the product page
4. Get your Secret Key: Developers → API keys → reveal "Secret key"
   - Use the test key (`sk_test_...`) first to verify everything works
   - Switch to live key (`sk_live_...`) when ready to launch

### 3. Deploy to Vercel

**Option A — via the Vercel dashboard (easiest):**

1. Push this folder to a GitHub repo (create new repo on github.com, follow instructions)
2. Go to vercel.com → "Add New Project"
3. Import your GitHub repo
4. Before deploying, expand "Environment Variables" and add:
   - `ANTHROPIC_API_KEY` = your Anthropic key
   - `STRIPE_SECRET_KEY` = your Stripe secret key
   - `STRIPE_PRICE_ID` = your Stripe price ID
5. Click Deploy — done in ~60 seconds
6. You'll get a live URL like `stackscan.vercel.app`

**Option B — via the Vercel CLI:**

```bash
npm install -g vercel
cd stackscan
vercel
# Follow prompts, then set env vars in the dashboard
```

### 4. Add a custom domain (optional, ~$12/year)

1. Buy a domain on Namecheap, Cloudflare, or Porkbun (e.g. stackscan.io, stacksense.ai)
2. In Vercel: Project → Settings → Domains → Add your domain
3. Follow Vercel's DNS instructions (add a CNAME record at your registrar)
4. SSL/HTTPS is automatic

## Cost per analysis

At current Anthropic pricing (~$3/million input tokens, $15/million output tokens):
- Each analysis uses roughly 500 input + 700 output tokens
- Cost per analysis: **~$0.012 (~1.2 cents)**
- 1,000 analyses = ~$12
- One paying user at $9/mo easily covers 700+ free analyses

## Local development (optional)

```bash
npm install
cp .env.example .env.local
# Fill in your API keys in .env.local
npx vercel dev
# Open http://localhost:3000
```

## How to grow this from $0 → $1000/mo

**Week 1 — launch and traffic:**
- Post on r/supplements, r/biohacking, r/Nootropics (follow rules, add value first)
- Post on Hacker News (Show HN)
- Post on Product Hunt
- Share on X/Twitter biohacking and longevity accounts

**Week 2–4 — SEO and content:**
- Write 5–10 blog posts on common supplement questions (migrate to a simple /blog page)
- Target long-tail keywords like "is it safe to take magnesium with zinc"
- Each post ends with a "Try the free analyzer" CTA

**Month 2+ — improve conversion:**
- Add email capture ("email me my results")
- Add shareable result pages (viral growth)
- A/B test the paywall ($5 vs $9 vs $12)
- Add one-time payment option ($5 per deep-dive analysis)

## Things to improve post-launch

- Rate limiting on `/api/analyze` (prevent abuse) — add IP-based limits via Vercel KV or Upstash Redis
- User accounts (track analysis history) — use Clerk or Auth.js
- Stripe webhook to actually unlock Pro features (currently checkout works but there's no auth tying payment to a user)
- Cache common supplement interactions to reduce API costs
- Mobile app wrapper once you have traction

## Legal notes

- Add a proper Privacy Policy and Terms of Service before serious marketing (use Termly or iubenda for generated versions — ~$10/mo)
- The disclaimer in the app is important — never position this as medical advice
- Don't reproduce copyrighted supplement research — the AI analyzes, it doesn't quote

## Questions?

Come back to Claude with questions at any point — debugging deployment, writing marketing copy, adding features, optimizing conversion. The project is yours to grow.
