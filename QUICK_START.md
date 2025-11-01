# Quick Start Guide

Get your portfolio up and running in minutes!

## 🚀 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 📝 Essential Updates

### 1. Personal Information (Priority: High)

Update these files with your actual information:

- **`components/Hero.tsx`** (Line ~45)
  - Name, tagline, and subtitle

- **`components/About.tsx`**
  - Your bio and description

- **`components/Navigation.tsx`** (Lines ~20-24)
  - GitHub, LinkedIn, and email links

- **`components/Contact.tsx`** (Lines ~29-42)
  - Contact information and social links

### 2. Projects (Priority: High)

- **`components/Projects.tsx`** (Lines ~12-68)
  - Replace placeholder projects with your actual projects
  - Include Problem → Solution → Impact format
  - Add real GitHub/demo links

### 3. Experience (Priority: High)

- **`components/Experience.tsx`** (Lines ~12-54)
  - Update with your work history
  - Add achievements and responsibilities

### 4. Resume (Priority: Medium)

- Add your resume PDF file to `/public/resume.pdf`
  - The download button in the Hero section links to this file

### 5. GitHub Integration (Priority: Medium)

- Option 1: Create `.env.local` file:
  ```
  NEXT_PUBLIC_GITHUB_USERNAME=your-actual-github-username
  ```

- Option 2: Update `components/GitHubActivity.tsx` directly
  - Change line 27: `const githubUsername = 'your-actual-username'`

### 6. SEO & Domain (Priority: Low)

- **`app/sitemap.ts`** - Replace `yourdomain.com` with your actual domain
- **`app/robots.ts`** - Replace `yourdomain.com` with your actual domain
- **`app/layout.tsx`** - Review and update metadata if needed

## 🎨 Customization Tips

### Colors
Edit `tailwind.config.js` to change the color scheme:
- Navy blue: `navy-*` classes
- Cyan: `cyan-*` classes

### Fonts
Fonts are already set up (Inter, Poppins, Roboto Mono). To change:
- Edit `app/layout.tsx` imports
- Update `tailwind.config.js` font families

### Animations
Animations use Framer Motion. To adjust:
- Edit animation props in component files
- Modify `tailwind.config.js` for CSS animations

## 📦 Build for Production

```bash
# Create production build
npm run build

# Test production build locally
npm start
```

## 🚢 Deploy

See `DEPLOYMENT.md` for detailed deployment instructions.

Quick deploy to Vercel:
```bash
npm i -g vercel
vercel
```

## ✨ Features Included

✅ Fully responsive design
✅ Smooth scroll animations
✅ SEO optimized
✅ Accessible (ARIA labels, semantic HTML)
✅ Fast loading (Next.js optimization)
✅ GitHub integration
✅ Contact form (ready for API integration)
✅ Resume download
✅ Modern UI with navy/cyan theme

## 🆘 Need Help?

- Check `DEPLOYMENT.md` for deployment issues
- Review component files for customization
- All components are well-commented for easy editing

## 📋 Pre-Deployment Checklist

- [ ] Updated all personal information
- [ ] Added real projects
- [ ] Updated work experience
- [ ] Added resume PDF
- [ ] Updated GitHub username (or disabled GitHub section)
- [ ] Updated social media links
- [ ] Tested contact form
- [ ] Updated domain in sitemap.ts and robots.ts
- [ ] Tested on mobile devices
- [ ] Built production version (`npm run build`)

You're all set! 🎉
