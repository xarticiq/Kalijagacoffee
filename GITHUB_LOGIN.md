# 🔐 How to Login to GitHub in Terminal

## 📋 Overview

GitHub doesn't use traditional "login" anymore. Instead, you authenticate when you push/pull code using a **Personal Access Token (PAT)**.

---

## 🎯 Quick Method: One-Time Setup

### Step 1: Create a Personal Access Token

1. **Go to GitHub**: https://github.com/settings/tokens
2. **Click** "Generate new token" → "Generate new token (classic)"
3. **Fill in:**
   - Note: `Kalijaga Project` (or any name)
   - Expiration: `90 days` (or your preference)
   - Scopes: ✓ Check **`repo`** (gives full control of repositories)
4. **Scroll down** and click "Generate token"
5. **COPY THE TOKEN** - You'll only see it once! Save it somewhere safe.

Example token: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Step 2: Configure Git (First Time Only)

Tell Git who you are:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Replace with your actual name and the email you use on GitHub.

### Step 3: Save Credentials (So You Don't Re-enter Every Time)

Windows has a credential manager built-in:

```bash
git config --global credential.helper manager
```

This will remember your token after first use!

---

## 🚀 How to Use It

### First Time Pushing:

```bash
cd d:\kj
git push
```

**Windows will prompt you:**
- A popup window will appear asking for credentials
- **Username**: Your GitHub username
- **Password**: Paste your Personal Access Token (the `ghp_xxx...` one)
- ✓ Check "Remember my credentials" (if available)

**After this**, Git will remember your token automatically!

---

## ⚡ Alternative: Save Token Directly

If the popup doesn't work, you can save credentials manually:

```bash
# Set up credential storage
git config --global credential.helper store

# Then push (you'll be prompted once)
git push
# Enter username and token when asked

# Credentials are now saved!
```

Your token will be stored in: `C:\Users\YourName\.git-credentials`

---

## 🔄 Complete Workflow Example

```bash
# 1. Configure Git (first time only)
git config --global user.name "John Doe"
git config --global user.email "john@example.com"
git config --global credential.helper manager

# 2. Add your GitHub repository
git remote add origin https://github.com/YOUR-USERNAME/kalijaga-ordering-system.git

# 3. Push to GitHub
git push -u origin main

# When prompted:
# Username: your-github-username
# Password: ghp_yourPersonalAccessToken

# 4. Done! Future pushes won't ask for credentials
git push
```

---

## 📝 Check Your Git Configuration

```bash
# View your name and email
git config --global user.name
git config --global user.email

# View all settings
git config --global --list

# Check credential helper
git config --global credential.helper
```

---

## 🆘 Troubleshooting

### "Support for password authentication was removed"

❌ **Problem**: You're using your GitHub password instead of a token

✅ **Solution**: 
1. Create a Personal Access Token (Step 1 above)
2. Use the token instead of your password

### "fatal: Authentication failed"

❌ **Problem**: Wrong username or expired/invalid token

✅ **Solution**:
1. Check your GitHub username (case-sensitive)
2. Create a new token at: https://github.com/settings/tokens
3. Make sure token has `repo` permission

### Token Expired

✅ **Solution**:
1. Go to: https://github.com/settings/tokens
2. Generate a new token
3. Next time you push, enter the new token
4. Git will save it automatically

### Popup Window Doesn't Appear

✅ **Solution**:
Use the credential store method:
```bash
git config --global credential.helper store
git push
# Enter credentials when prompted in terminal
```

### Clear Saved Credentials

If you need to change username/token:

```bash
# Windows - Clear stored credentials
cmdkey /delete:git:https://github.com

# Or use Git Credential Manager
git credential-manager uninstall
git credential-manager install
```

---

## 🎯 Quick Commands Reference

```bash
# Configure Git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Enable credential storage
git config --global credential.helper manager

# Check current config
git config --global --list

# Test connection
git ls-remote https://github.com/YOUR-USERNAME/kalijaga-ordering-system.git
```

---

## 🔒 Security Best Practices

### DO:
✅ Use Personal Access Tokens, not passwords
✅ Set token expiration dates
✅ Only give necessary permissions (repo for this project)
✅ Keep tokens private (never share or commit them)
✅ Regenerate tokens if compromised

### DON'T:
❌ Share your token with anyone
❌ Commit tokens to Git
❌ Use tokens in public scripts
❌ Give more permissions than needed

---

## 🌟 SSH Alternative (Optional)

For advanced users who prefer SSH over HTTPS:

### Generate SSH Key:
```bash
ssh-keygen -t ed25519 -C "your@email.com"
# Press Enter to accept default location
# Enter a passphrase (optional)
```

### Add to GitHub:
1. Copy key: `cat ~/.ssh/id_ed25519.pub`
2. Go to: https://github.com/settings/ssh/new
3. Paste and save

### Use SSH URL:
```bash
git remote remove origin
git remote add origin git@github.com:YOUR-USERNAME/kalijaga-ordering-system.git
git push -u origin main
```

---

## ✅ Summary

**Simplest Method:**
1. Create Personal Access Token at: https://github.com/settings/tokens
2. Run: `git config --global credential.helper manager`
3. Push to GitHub: `git push`
4. Enter username and token when prompted
5. Token is saved - never need to enter again!

**Your token is like a password**, but safer and can be revoked anytime.

---

## 📞 Need Your Token Again?

If you lost your token:
1. ❌ You can't recover it
2. ✅ Create a new one at: https://github.com/settings/tokens
3. ✅ Use the new token next time you push
4. ✅ Old token will be automatically replaced

---

**You're now ready to push to GitHub!** 🚀

For the complete GitHub setup process, see **GITHUB_SETUP.md**
