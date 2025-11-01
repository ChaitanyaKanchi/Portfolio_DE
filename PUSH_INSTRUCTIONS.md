# Push to GitHub - Step by Step

Your code is committed and ready. Here's how to push:

## Quick Solution (Recommended)

### Step 1: Get a Personal Access Token
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name it: "Portfolio Push"
4. Select scope: **`repo`** ✅
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again!)

### Step 2: Push with Token
Run this command:

```bash
git push -u origin main
```

When prompted:
- **Username:** `ChaitanyaKanchi`
- **Password:** Paste your **Personal Access Token** (not your GitHub password)

---

## Alternative: Use Token in URL (One-time)

You can also push using the token directly in the URL:

```bash
# Replace YOUR_TOKEN with your actual token
git push https://YOUR_TOKEN@github.com/ChaitanyaKanchi/Portfolio_DE.git main
```

---

## After Successful Push

Once pushed, you can:
1. View your repo: https://github.com/ChaitanyaKanchi/Portfolio_DE
2. Deploy to Vercel directly from GitHub (Vercel can import from GitHub)
3. Set up automatic deployments on every push

---

**Note:** If you see a 403 error, it means the cached credentials are for a different account. Using a Personal Access Token will override this.
