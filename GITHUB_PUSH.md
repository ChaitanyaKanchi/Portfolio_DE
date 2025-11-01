# Push to GitHub - Authentication Required

Your code has been committed locally, but you need to authenticate with GitHub to push.

## Solution: Use Personal Access Token

### Step 1: Create a Personal Access Token
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name (e.g., "Portfolio Deployment")
4. Select scopes: Check **`repo`** (full control of private repositories)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)

### Step 2: Push using the token
Run this command and use your token as the password:

```bash
cd "/Users/raviteja/Desktop/chaitanya portfolio "
git push -u origin main
```

When prompted:
- Username: `ChaitanyaKanchi`
- Password: **Paste your Personal Access Token** (not your GitHub password)

---

## Alternative: Use GitHub CLI

### Install GitHub CLI (if not installed):
```bash
brew install gh
```

### Authenticate:
```bash
gh auth login
```

### Then push:
```bash
git push -u origin main
```

---

## Or: Push from GitHub Desktop

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your `ChaitanyaKanchi` account
3. Add the repository
4. Click "Push origin"

---

**Your code is already committed locally and ready to push!**

Once pushed, you can deploy directly to Vercel from GitHub.

