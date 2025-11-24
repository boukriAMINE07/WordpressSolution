# GitHub Setup Guide

Quick step-by-step guide to get your project on GitHub.

## Prerequisites

- GitHub account (create at [github.com](https://github.com))
- Git installed locally
- Your project ready to push

## Quick Start

### 1. Create GitHub Repository

```bash
# Option A: Via command line
gh repo create ecommerce-platform --public --source=. --remote=origin --push

# Option B: Via GitHub website
# - Go to https://github.com/new
# - Create repository "ecommerce-platform"
# - Copy HTTPS clone URL
```

### 2. Push Your Code

```bash
# Add GitHub as remote
git remote add origin https://github.com/yourusername/ecommerce-platform.git

# Create main branch and push
git branch -M main
git push -u origin main

# For future pushes
git push origin main
```

### 3. Verify

- Go to `https://github.com/yourusername/ecommerce-platform`
- You should see all your files!

## Repository Settings

### Enable Important Features

1. **Settings** → **General**
   - Uncheck "Merge button" → Check only "Squash and merge" (clean history)

2. **Settings** → **Branch protection rules**
   - Click "Add rule" for branch `main`
   - Check "Require pull request reviews before merging" (require 1 review)
   - Check "Require status checks to pass" (optional, if you add tests)

3. **Settings** → **Secrets and variables** → **Actions**
   - Add any GitHub Actions secrets here

## Useful GitHub Features

### Create Release
```bash
# Tag your code
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0

# Then create release on GitHub website
# Go to Releases → Create release from v1.0.0
```

### Issues Template
Create `.github/ISSUE_TEMPLATE/bug_report.md`:
```markdown
---
name: Bug report
about: Create a report to help us improve
---

## Describe the bug
A clear description of what the bug is.

## To reproduce
Steps to reproduce the behavior.

## Expected behavior
What should happen.

## Actual behavior
What actually happens.

## Screenshots
If applicable, add screenshots.

## Environment
- OS: [e.g. macOS]
- Node version: [e.g. 18.0]
- Browser: [e.g. Chrome]
```

### Pull Request Template
Create `.github/PULL_REQUEST_TEMPLATE.md`:
```markdown
## Description
Brief description of changes.

## Type of change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How was this tested?

## Checklist
- [ ] Code follows project style
- [ ] No console errors
- [ ] Updated documentation
- [ ] Tested locally
```

## Collaborators & Teams

### Add Collaborators
1. Settings → Collaborators
2. Click "Add people"
3. Search for GitHub username
4. Select permission level (Maintainer, Developer, or Triager)

## GitHub Actions (CI/CD)

### Create Automated Tests
Create `.github/workflows/test.yml`:
```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run typecheck
      - run: npm run build
```

## Common GitHub Tasks

### Clone to your machine
```bash
git clone https://github.com/yourusername/ecommerce-platform.git
cd ecommerce-platform
npm install
npm run dev
```

### Create feature branch
```bash
git checkout -b feature/new-feature-name
# Make changes
git add .
git commit -m "Description of changes"
git push origin feature/new-feature-name
# Create Pull Request on GitHub
```

### Update fork from upstream
```bash
git remote add upstream https://github.com/original-owner/repo.git
git fetch upstream
git rebase upstream/main
git push origin main
```

## GitHub Pages (Optional - for Documentation)

Enable GitHub Pages to host auto-generated docs:

1. Settings → Pages
2. Select branch `main`
3. Select folder `docs/`
4. Your docs will be at `https://yourusername.github.io/ecommerce-platform`

## Tips & Best Practices

- **Meaningful commits:** `git commit -m "Add product filtering feature"` ✅ instead of `"fix"` ❌
- **Regular pushes:** Push at least daily to avoid losing work
- **Use branches:** Never commit directly to `main` in team settings
- **Write READMEs:** Good documentation helps contributors
- **Add .gitignore:** Already included - don't commit `node_modules/` or `.env`
- **License:** MIT license included - modify if needed

## Getting Help

- **GitHub Docs:** [docs.github.com](https://docs.github.com)
- **GitHub Community:** [github.community](https://github.community)
- **Stack Overflow:** Tag questions with `github` or `git`

---

**Next Step:** Follow the [DEPLOYMENT.md](./DEPLOYMENT.md) guide to deploy to Vercel! 🚀
