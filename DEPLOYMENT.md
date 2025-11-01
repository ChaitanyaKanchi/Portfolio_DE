# Deployment Guide

This guide will help you deploy your portfolio website to Vercel or Netlify.

## Prerequisites

- Node.js 18+ installed
- GitHub account (for easy deployment)
- Your portfolio content ready (resume, projects, contact info)

## Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Update Your Information

Before deploying, make sure to update:

1. **Personal Information** in components:
   - `components/Hero.tsx` - Name and tagline
   - `components/About.tsx` - Bio content
   - `components/Contact.tsx` - Email, LinkedIn, GitHub links
   - `components/Navigation.tsx` - Social media links

2. **Projects** in `components/Projects.tsx`:
   - Replace placeholder projects with your actual projects
   - Update GitHub and demo links

3. **Experience** in `components/Experience.tsx`:
   - Update with your actual work experience

4. **GitHub Integration**:
   - Add your GitHub username to `.env.local`:
     ```
     NEXT_PUBLIC_GITHUB_USERNAME=your-actual-username
     ```

5. **Resume**:
   - Add your resume PDF to `/public/resume.pdf`

6. **SEO**:
   - Update `app/sitemap.ts` with your actual domain
   - Update `app/robots.ts` with your actual domain
   - Review `app/layout.tsx` metadata

## Deploy to Vercel (Recommended)

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Add environment variables if needed:
   - `NEXT_PUBLIC_GITHUB_USERNAME=yourusername`
7. Click "Deploy"

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# For production
vercel --prod
```

## Deploy to Netlify

### Option 1: Deploy via Netlify Dashboard

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Add environment variables:
   - `NEXT_PUBLIC_GITHUB_USERNAME=yourusername`
7. Click "Deploy site"

### Option 2: Deploy via Netlify CLI

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod
```

## Environment Variables

Create a `.env.local` file for local development:

```
NEXT_PUBLIC_GITHUB_USERNAME=yourusername
```

For production, add these in your hosting platform's environment variables section.

## Custom Domain

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### Netlify
1. Go to Site settings
2. Click "Domain management"
3. Add custom domain
4. Configure DNS as instructed

## Contact Form Setup

The contact form currently uses a placeholder submission. For production:

### Option 1: Formspree
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update `components/Contact.tsx` to use the API endpoint

### Option 2: EmailJS
1. Sign up at [emailjs.com](https://emailjs.com)
2. Configure email service
3. Update contact form to use EmailJS SDK

### Option 3: Custom API
Create your own API endpoint using Next.js API routes

## Post-Deployment Checklist

- [ ] Test all navigation links
- [ ] Verify resume download works
- [ ] Check mobile responsiveness
- [ ] Test contact form
- [ ] Verify GitHub integration (if enabled)
- [ ] Check all social media links
- [ ] Verify SEO metadata
- [ ] Test page load speed
- [ ] Check accessibility (screen reader, keyboard navigation)

## Performance Optimization

The portfolio is already optimized with:
- Next.js automatic code splitting
- Image optimization (when you add images)
- Font optimization
- CSS minification
- Lazy loading animations

## Support

For issues or questions:
- Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
- Netlify documentation: [docs.netlify.com](https://docs.netlify.com)
