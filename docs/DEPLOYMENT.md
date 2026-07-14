# Deployment Guide
### cachewithme.in — Vercel + Hostinger + GitHub CI/CD

---

## How It All Fits Together

```
  YOUR MACHINE                GITHUB                    VERCEL                   BROWSER
  ────────────                ──────                    ──────                   ───────
  npm run build  ──(pass)──►  git push    ──trigger──►  build & deploy  ──────►  cachewithme.in
  (catch errors               origin                    ~60 seconds              (HTTPS auto)
   before push)               master                         │
                                                        preview URL for
                                                        non-master branches
```

```
  DNS FLOW (one-time setup)
  ─────────────────────────
  Browser asks: "where is cachewithme.in?"
        │
        ▼
  Hostinger DNS
  ├── @ A record  ──────────────────────────►  76.76.21.21  (Vercel's IP)
  └── www CNAME   ──────────────────────────►  cname.vercel-dns.com
                                                      │
                                                      ▼
                                               Vercel routes to
                                               your Next.js app
```

| What | Where | Cost |
|------|-------|------|
| Frontend (Next.js) | Vercel | Free (Hobby plan) |
| Domain | Hostinger (already purchased) | Already paid |
| CI/CD pipeline | Vercel + GitHub (automatic) | Free |
| Backend/Lab API | Railway (Week 4 onwards) | Free tier |

---

## What We Did — Step by Step

### Step 1: Verify build locally
```powershell
cd C:\Users\abhis\portfolio
npm run build
```
**Why:** Vercel runs the exact same build. Catching errors locally saves a failed deploy.  
Output to look for: `✓ Compiled successfully` + zero TypeScript errors.

---

### Step 2: Commit and push to GitHub
```powershell
git add src/app/globals.css src/app/layout.tsx \
        src/components/layout/Navbar.tsx \
        src/components/layout/Footer.tsx \
        src/components/layout/PaletteProvider.tsx \
        src/components/ui/PaletteSwitcher.tsx
git commit -m "feat: implement 4-palette live switcher"
git push origin master
```
**Why:** Vercel watches your GitHub repo. A push to `master` triggers a production deploy automatically.

> If you see a 403 error: open **Windows Credential Manager → Windows Credentials → remove `git:https://github.com`**, then push again and sign in with your personal GitHub account (`cachewithme`).

---

### Step 3: Import repo into Vercel
1. Go to **vercel.com** → Sign up / log in with GitHub (personal account)
2. **Add New → Project → Import `personal-site`**
3. Vercel auto-detects Next.js — don't change any settings
4. Click **Deploy**

**Why:** This is a one-time link. After this, every `git push` auto-deploys — you never touch Vercel manually again.

Result: `https://personal-site-pink-tau.vercel.app/` — your site is live on a Vercel URL.

---

### Step 4: Add custom domain in Vercel
1. Vercel dashboard → `personal-site` → **Settings → Domains**
2. Add `cachewithme.in` → **Add**
3. Add `www.cachewithme.in` → **Add**

**Why:** Tells Vercel to serve your app when traffic arrives for these domain names. Vercel also auto-provisions the HTTPS certificate here.

---

### Step 5: Fix DNS records in Hostinger

Go to **hPanel → Domains → cachewithme.in → DNS Records**.

#### 5a — Update the root domain (`@`) A record
Hostinger creates a default A record pointing to their own servers. You need to change it to Vercel's IP.

| Action | Type | Name | Old value | New value |
|--------|------|------|-----------|-----------|
| **Edit** | A | `@` | `2.57.91.91` | `76.76.21.21` |

**Why:** The `@` A record tells DNS "the root domain lives at this IP." Changing it from Hostinger's IP to Vercel's IP routes visitors to your deployed app.

#### 5b — Replace the `www` CNAME
Hostinger creates a default CNAME `www → cachewithme.in` (points back to itself). Delete it and add the Vercel one.

| Action | Type | Name | Value |
|--------|------|------|-------|
| **Delete** | CNAME | `www` | `cachewithme.in` |
| **Add** | CNAME | `www` | `cname.vercel-dns.com` |

**Why:** The CNAME routes `www.cachewithme.in` to Vercel's edge network. The old record was a self-referencing loop — it had to go first or Hostinger rejects the new one as a conflict.

---

### Step 6: Wait for DNS propagation
- Vercel → Settings → Domains → wait for green checkmarks on both `cachewithme.in` and `www.cachewithme.in`
- Usually 10–60 minutes; can take up to 48 hours in the worst case
- Once green: `https://cachewithme.in` is live with HTTPS

---

## Ongoing: How Every Future Deploy Works

```powershell
# Make changes locally, then:
npm run build          # verify no errors
git add <files>
git commit -m "..."
git push origin master  # → Vercel deploys automatically in ~60s
```

For experimental changes — use a branch so your live site is never affected:
```powershell
git checkout -b week-2-homepage
git push origin week-2-homepage
# → Vercel creates a preview URL, cachewithme.in unchanged
# When ready:
git checkout master
git merge week-2-homepage
git push origin master   # → goes live
```

---

## Part 1 — Deploy to Vercel (First Time)

### Step 1: Create a Vercel account

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up**
3. Choose **Continue with GitHub** — this connects your GitHub account automatically
4. Authorize Vercel to access your GitHub

### Step 2: Import your GitHub repo

1. On the Vercel dashboard, click **Add New → Project**
2. Find `personal-site` in the list and click **Import**
3. Vercel will auto-detect it as a Next.js project — **do not change any settings**
4. Click **Deploy**

Vercel will build your project. This takes about 60–90 seconds.

When it finishes, you'll get a free URL like `personal-site-abc123.vercel.app`. Your site is live.

### Step 3: Verify the deployment

Open the Vercel URL and check:
- [ ] Homepage loads
- [ ] Dark/light mode toggle works
- [ ] Navigation links are visible
- [ ] No broken layout on mobile

---

## Part 2 — Connect Your Hostinger Domain

You have `cachewithme.in` on Hostinger. You need to tell Hostinger to point visitors to Vercel.

There are two ways to do this. **Option B is recommended** — it keeps all your Hostinger settings intact and only changes the DNS records that matter.

---

### Option A — Change Nameservers (Simpler, all DNS managed by Vercel)

> Use this if you don't use Hostinger email or any other Hostinger services on this domain.

**In Vercel:**
1. Go to your project → **Settings → Domains**
2. Type `cachewithme.in` and click **Add**
3. Also add `www.cachewithme.in`
4. Vercel will show you two nameserver addresses, something like:
   ```
   ns1.vercel-dns.com
   ns2.vercel-dns.com
   ```

**In Hostinger:**
1. Log in to [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Go to **Domains → cachewithme.in → DNS / Nameservers**
3. Click **Change Nameservers**
4. Replace the existing nameservers with the two Vercel provided above
5. Save

> DNS changes take 24–48 hours to fully propagate worldwide, but usually work within 1–2 hours.

---

### Option B — Add DNS Records Only (Recommended — keeps Hostinger DNS)

> Use this if you want to keep Hostinger managing your DNS (safer, no lockout risk).

**In Vercel:**
1. Go to your project → **Settings → Domains**
2. Type `cachewithme.in` → **Add**
3. Also add `www.cachewithme.in` → **Add**
4. Vercel will show you the records it needs. They will look like this:

**In Hostinger:**
1. Log in to [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Go to **Domains → cachewithme.in → DNS / Nameservers → DNS Records**
3. Add or update the following records:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | `@` | `76.76.21.21` | 3600 |
| CNAME | `www` | `cname.vercel-dns.com` | 3600 |

> `@` means the root domain (cachewithme.in itself). `www` means www.cachewithme.in.

4. **Delete any existing A record for `@`** before adding the new one (Hostinger may have set one pointing to their servers)
5. Save

**Wait 1–2 hours**, then go back to Vercel → Settings → Domains. You'll see a green checkmark when it's connected.

### Step: Force www → root redirect

In Vercel, after both domains are added:
- Set `cachewithme.in` as the **primary domain**
- Set `www.cachewithme.in` to **redirect to** `cachewithme.in`

Vercel handles HTTPS automatically — no certificate purchase needed.

---

## Part 3 — CI/CD Pipeline (How Auto-Deploy Works)

Once Vercel is connected to your GitHub repo, this happens automatically every time:

### Push to `master` → Production deploy

```bash
git add .
git commit -m "your message"
git push origin master
```

→ Vercel builds and deploys to **cachewithme.in** in ~60 seconds.

### Push to any other branch → Preview deploy

```bash
git checkout -b week-2-homepage
# make changes
git push origin week-2-homepage
```

→ Vercel deploys to a **temporary preview URL** like `personal-site-git-week-2-homepage.vercel.app`
→ You can share this URL to review changes before merging to master
→ Your live site is NOT affected

### Merge to master → Goes live

```bash
git checkout master
git merge week-2-homepage
git push origin master
```

→ Preview becomes production. cachewithme.in is updated.

---

## Part 4 — Recommended Git Branching Strategy

```
master          → always live on cachewithme.in
  └── week-2    → preview URL while building
  └── week-3    → preview URL while building
  └── hotfix    → quick fixes, merge directly to master
```

**Rule:** Never push broken code directly to `master`. Build on a branch, verify the Vercel preview, then merge.

---

## Part 5 — Environment Variables

Some features need secret keys (API tokens, etc.) that must NOT be committed to GitHub.

### Setting env vars on Vercel

1. Vercel dashboard → your project → **Settings → Environment Variables**
2. Add each variable:
   - Name: `NEXT_PUBLIC_SOMETHING` (for frontend-accessible vars)
   - Name: `SOMETHING_SECRET` (for server-only vars)
   - Environment: tick **Production** + **Preview**
3. Save → Vercel will use these on every build

### Local development

Create a `.env.local` file in your project root (already in `.gitignore` — safe):

```bash
# .env.local — never commit this file
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# Add more variables as needed in Week 4+
```

---

## Part 6 — Deployment Checklist (Before Going Live)

Run through this before announcing your site:

### Code
- [ ] `npm run build` passes locally with zero errors
- [ ] No TypeScript errors (`npx tsc --noEmit`)
- [ ] All PLACEHOLDER values in `content/*.config.ts` are filled in

### Content
- [ ] Profile photo added at `public/images/avatar.jpg`
- [ ] Resume PDF added at `public/files/resume.pdf`
- [ ] LinkedIn and GitHub URLs updated in `content/site.config.ts`

### DNS
- [ ] Vercel shows green checkmark for `cachewithme.in`
- [ ] Vercel shows green checkmark for `www.cachewithme.in`
- [ ] `https://cachewithme.in` loads correctly in browser
- [ ] `https://www.cachewithme.in` redirects to `cachewithme.in`
- [ ] HTTPS padlock is visible (Vercel auto-provisions the certificate)

### Quality
- [ ] Run Lighthouse audit: Chrome DevTools → Lighthouse → Analyse page load
  - Performance: 90+
  - Accessibility: 95+
  - Best Practices: 95+
  - SEO: 100
- [ ] Test on mobile (375px width minimum)
- [ ] Test dark mode and light mode
- [ ] All navigation links work

---

## Part 7 — Monitoring & Alerts

### Vercel Analytics (already configured)
- Go to Vercel dashboard → your project → **Analytics**
- Shows: page views, unique visitors, top pages
- No cookie banner needed — privacy-first by default

### Deploy failure notifications
- Vercel emails you automatically if a build fails
- The live site stays on the last successful build
- Fix the issue, push again — Vercel retries

### Checking deploy status
- Vercel dashboard → your project → **Deployments** tab
- Every push is listed with build logs
- Click any deployment to see what happened

---

## Part 8 — Future: Lab API on Railway (Week 4)

When you build the FastAPI backend:

1. Create account at [railway.app](https://railway.app) → Sign in with GitHub
2. New Project → Deploy from GitHub → select `personal-site` repo (or a separate `lab-api` repo)
3. Railway auto-detects Python → set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Railway gives you a URL like `lab-api-production.up.railway.app`

**Connect the subdomain in Hostinger:**

| Type | Name | Value |
|------|------|-------|
| CNAME | `lab-api` | `lab-api-production.up.railway.app` |

This makes `lab-api.cachewithme.in` point to your FastAPI backend.

5. Update `content/lab.config.ts`:
```ts
apiBaseUrl: "https://lab-api.cachewithme.in",
```

---

## Quick Reference — Commands You'll Use Daily

```bash
# Start local dev server
cd C:\Users\abhis\portfolio
npm run dev
# → open http://localhost:3000

# Check for errors before pushing
npm run build

# Push to production
git add .
git commit -m "your message"
git push origin master

# Create a feature branch (safe to experiment)
git checkout -b feature-name
git push origin feature-name
# → Vercel creates a preview URL automatically
```