# Deploy to Vercel - Quick Guide

Your portfolio is ready to deploy! Choose one of these methods:

## Method 1: Deploy via Vercel CLI (Easiest - No GitHub needed)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```
This will open your browser to authenticate.

### Step 3: Deploy
```bash
cd "/Users/raviteja/Desktop/chaitanya portfolio "
vercel
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? (Select your account)
- Link to existing project? **No**
- Project name? (Press Enter for default or type a name)
- Directory? (Press Enter for `./`)
- Override settings? **No**

### Step 4: Deploy to Production
After the preview deployment, deploy to production:
```bash
vercel --prod
```

✅ **Done!** Your site will be live at `https://your-project-name.vercel.app`

---

## Method 2: Deploy via GitHub (Recommended for continuous deployment)

### Step 1: Initialize Git Repository
```bash
cd "/Users/raviteja/Desktop/chaitanya portfolio "
git init
git add .
git commit -m "Initial commit: Portfolio website"
```

### Step 2: Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and create a new repository
2. Don't initialize with README, .gitignore, or license
3. Copy the repository URL

### Step 3: Push to GitHub
```bash
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

### Step 4: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Click **"Deploy"**

✅ **Done!** Every push to GitHub will automatically deploy to Vercel.

---

## Post-Deployment Checklist

- [ ] Update domain in `app/sitemap.ts` (replace `yourdomain.com`)
- [ ] Update domain in `app/robots.ts` (replace `yourdomain.com`)
- [ ] Add your resume PDF to `/public/resume.pdf`
- [ ] Update contact form to use a real backend (Formspree/EmailJS)
- [ ] Add GitHub username to environment variables if using GitHub section
- [ ] Test all links and navigation
- [ ] Test on mobile devices
- [ ] Verify resume download works

---

## Environment Variables (Optional)

If you want to use GitHub integration, add in Vercel dashboard:
- Go to Project Settings → Environment Variables
- Add: `NEXT_PUBLIC_GITHUB_USERNAME` = `your-github-username`

---

## Custom Domain (Optional)

1. Go to your Vercel project settings
2. Click **"Domains"**
3. Add your custom domain
4. Follow DNS configuration instructions

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment

Good luck! 🚀
