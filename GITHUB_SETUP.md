# 🚀 Push Your Movie Streaming Site to GitHub

Complete step-by-step guide to get your project on GitHub.

## 📋 Prerequisites

Before you start, make sure you have:
- [x] Git installed on your computer
- [x] A GitHub account (sign up at [github.com](https://github.com))

### Check if Git is Installed
```bash
git --version
```

If not installed, download from: https://git-scm.com/downloads

---

## 🎯 Step-by-Step Guide

### Step 1: Create a New Repository on GitHub

1. Go to [GitHub](https://github.com)
2. Click the **"+"** icon in the top right
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name:** `movie-streaming-site` (or your preferred name)
   - **Description:** "A modern movie streaming and booking platform with HTML, CSS, and JavaScript"
   - **Visibility:** Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have one)
5. Click **"Create repository"**

GitHub will show you commands - **keep this page open**, we'll use them!

---

### Step 2: Initialize Git in Your Project

Open PowerShell or Command Prompt and navigate to your project folder:

```powershell
# Navigate to your project
cd "C:\Users\ASUS\OneDrive\Desktop\Movie-streaming-site-with-HTML-CSS-and-JavaScript.-main\Movie-streaming-site-with-HTML-CSS-and-JavaScript.-main"

# Verify you're in the right folder (should show your files)
dir
```

---

### Step 3: Configure Git (First Time Only)

If this is your first time using Git:

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "your.email@example.com"

# Verify settings
git config --list
```

---

### Step 4: Initialize Repository and Make First Commit

```bash
# Initialize Git repository
git init

# Check status (see all files)
git status

# Add all files to staging
git add .

# Commit with a message
git commit -m "Initial commit: Movie streaming site with booking system"
```

---

### Step 5: Connect to GitHub

Replace `YOUR-USERNAME` and `YOUR-REPO-NAME` with your actual GitHub username and repository name:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Verify remote was added
git remote -v
```

**Example:**
```bash
git remote add origin https://github.com/johnsmith/movie-streaming-site.git
```

---

### Step 6: Push to GitHub

```bash
# Rename branch to main (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

You may be asked to log in to GitHub. Enter your credentials.

---

### Step 7: Verify on GitHub

1. Go to your repository on GitHub
2. Refresh the page
3. You should see all your files! 🎉

---

## 📝 Common Git Commands for Future Updates

### After Making Changes

```bash
# Check what changed
git status

# Add specific file
git add filename.html

# Or add all changes
git add .

# Commit changes
git commit -m "Add: Description of what you changed"

# Push to GitHub
git push
```

### Examples of Good Commit Messages

```bash
git commit -m "Add: Interactive seat selection feature"
git commit -m "Fix: Theme toggle not persisting on page reload"
git commit -m "Update: Improve mobile responsiveness"
git commit -m "Refactor: Optimize booking system code"
git commit -m "Docs: Update README with new features"
```

---

## 🔧 Troubleshooting

### Problem: "git is not recognized"
**Solution:** Git is not installed. Download from https://git-scm.com/downloads

### Problem: "fatal: not a git repository"
**Solution:** Make sure you're in the correct folder and run `git init`

### Problem: "remote origin already exists"
**Solution:** Remove existing remote and add again:
```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
```

### Problem: "failed to push"
**Solution:** Pull first, then push:
```bash
git pull origin main --rebase
git push origin main
```

### Problem: Need to update username/email
```bash
git config --global user.name "New Name"
git config --global user.email "new.email@example.com"
```

---

## 🌿 Working with Branches (Optional)

For adding new features:

```bash
# Create and switch to new branch
git checkout -b feature/new-feature

# Make your changes...

# Commit changes
git add .
git commit -m "Add: New feature description"

# Push branch to GitHub
git push origin feature/new-feature

# Switch back to main branch
git checkout main

# Merge feature into main (after testing)
git merge feature/new-feature

# Push updated main
git push origin main

# Delete feature branch (optional)
git branch -d feature/new-feature
```

---

## 📊 Repository Settings (Optional)

### Add Topics
1. Go to your repository
2. Click "⚙️ Settings" → Under "About" → Add topics:
   - `html`
   - `css`
   - `javascript`
   - `movie-streaming`
   - `booking-system`
   - `responsive-design`

### Add Description
In "About" section, add:
```
🎬 Modern movie streaming and booking platform with search, filters, favorites, dark mode, and complete ticket booking system.
```

### Enable GitHub Pages (Optional)
1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: main → / (root)
4. Save
5. Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

---

## 🎨 Customize Your Repository

### Add a Banner Image
1. Create a banner image (recommended: 1280x640px)
2. Upload to GitHub
3. Add to README:
```markdown
![Banner](https://your-image-url.png)
```

### Add Badges
Already included in README:
- License badge
- Technology badges
- Build status (if you add CI/CD)

### Create Issues and Projects
- **Issues:** For bug tracking and feature requests
- **Projects:** For organizing tasks
- **Wiki:** For additional documentation

---

## ✅ Final Checklist

- [x] README.md updated with all features
- [x] .gitignore file created
- [x] LICENSE file added
- [x] CONTRIBUTING.md guide created
- [x] All documentation files included
- [x] Git initialized
- [x] Files committed
- [x] Pushed to GitHub
- [x] Repository visible on GitHub
- [x] Description and topics added

---

## 🎉 You're Done!

Your project is now on GitHub! Share your repository:

```
https://github.com/YOUR-USERNAME/YOUR-REPO-NAME
```

### Next Steps:
- ⭐ Star your own repository
- 📝 Create issues for future enhancements
- 🔀 Accept pull requests from contributors
- 📢 Share on social media
- 💼 Add to your portfolio

---

## 📚 Learn More

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Congratulations! Your movie streaming site is now open source! 🎊**

