# Complete Guide: Push JobCart AI to GitHub & Setup Jenkins Pipeline

## Prerequisites
1. ✅ Git installed on your machine (check: `git --version`)
2. ✅ GitHub account created (https://github.com)
3. ✅ All files ready in your project folder

---

## STEP 1: Create a GitHub Repository

### Via Web Browser:
1. Go to https://github.com/new
2. Enter repository name: `jobcart-ai`
3. Add description: "AI-powered job application with tailored resume generation"
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**
7. Copy the repository URL (you'll need it in Step 3)

Example URL: `https://github.com/your-username/jobcart-ai.git`

---

## STEP 2: Navigate to Your Project Folder

Open PowerShell and run:

```powershell
cd c:\Users\saira\allinone\Downloads\jobcart-ai-app
```

---

## STEP 3: Initialize Git Repository & Push Code

### If you haven't initialized git yet:

```powershell
# Initialize git
git init

# Configure git (use your GitHub email and name)
git config user.email "your-email@example.com"
git config user.name "Your Name"

# Add all files to staging
git add .

# Create first commit
git commit -m "Initial commit: JobCart AI - AI-powered job applications with tailored resumes"

# Add remote repository (replace YOUR_USERNAME and repo URL)
git remote add origin https://github.com/YOUR_USERNAME/jobcart-ai.git

# Push to GitHub (this will prompt for credentials)
git branch -M main
git push -u origin main
```

### If git is already initialized:

```powershell
# Check existing remote
git remote -v

# If no origin, add it
git remote add origin https://github.com/YOUR_USERNAME/jobcart-ai.git

# Stage all changes
git add .

# Commit changes
git commit -m "Add all project files"

# Push to GitHub
git push -u origin main
```

---

## STEP 4: GitHub Authentication (Choose One)

### Option A: HTTPS with Personal Access Token (Recommended)

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Name: `jobcart-jenkins`
4. Select scopes:
   - ✅ `repo` (full control of private repositories)
   - ✅ `workflow` (update GitHub Actions/workflows)
5. Copy the token
6. When Git prompts for password, paste the token instead

### Option B: SSH Key (More Secure)

```powershell
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "your-email@example.com"

# Press Enter for all prompts (uses default location)

# Copy public key
cat ~/.ssh/id_ed25519.pub
```

Then add this key to GitHub:
1. Go to GitHub Settings → SSH and GPG keys
2. Click "New SSH key"
3. Paste your public key
4. Save

Then push using SSH:
```powershell
git remote set-url origin git@github.com:YOUR_USERNAME/jobcart-ai.git
git push -u origin main
```

---

## STEP 5: Verify Upload to GitHub

1. Go to https://github.com/YOUR_USERNAME/jobcart-ai
2. You should see all your files uploaded
3. Check that these folders/files exist:
   - ✅ src/
   - ✅ public/
   - ✅ Jenkinsfile
   - ✅ Dockerfile
   - ✅ package.json
   - ✅ .gitignore
   - ✅ .env.local (should NOT show if gitignored)

---

## STEP 6: Setup Jenkins CI/CD Pipeline

### Prerequisites:
- Jenkins installed and running
- Jenkins has access to internet (GitHub)
- Docker installed on Jenkins server (for containerization)

### Setup Steps:

#### 6.1: Add GitHub Credentials to Jenkins

1. Open Jenkins (http://localhost:8080 or your Jenkins URL)
2. Go to **Manage Jenkins** → **Manage Credentials**
3. Click **Global** → **Add Credentials**
4. Choose credential type: **GitHub Personal Access Token**
5. Paste your GitHub token
6. ID: `github-token`
7. Click **Create**

#### 6.2: Create Jenkins Job/Pipeline

1. Click **New Item**
2. Enter name: `JobCart-AI-Pipeline`
3. Select **Pipeline**
4. Click **OK**

#### 6.3: Configure Pipeline

In the job configuration:

1. **Description**: JobCart AI - GitHub to Production Pipeline

2. **Pipeline** section:
   - Definition: **Pipeline script from SCM**
   - SCM: **Git**
   - Repository URL: `https://github.com/YOUR_USERNAME/jobcart-ai.git`
   - Credentials: Select `github-token` you created
   - Branches to build: `*/main`
   - Script Path: `Jenkinsfile`

3. **Build Triggers**:
   - ✅ Check: **GitHub hook trigger for GITScm polling**

4. Click **Save**

#### 6.4: Setup GitHub Webhook (Auto-trigger Pipeline)

1. Go to your GitHub repo
2. Settings → Webhooks → Add webhook
3. Payload URL: `http://your-jenkins-server:8080/github-webhook/`
4. Content type: `application/json`
5. Events: Select `Just the push event`
6. ✅ Active
7. Click **Add webhook**

Now every time you push to GitHub, Jenkins will automatically trigger the pipeline!

---

## STEP 7: Push Code Updates (Ongoing)

Whenever you make changes:

```powershell
# Navigate to project
cd c:\Users\saira\allinone\Downloads\jobcart-ai-app

# Check status
git status

# Stage changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push origin main
```

Jenkins will automatically:
- ✅ Pull latest code
- ✅ Install dependencies
- ✅ Run tests & lint
- ✅ Build Docker image
- ✅ Push to registry
- ✅ Deploy to production

---

## STEP 8: Monitor Jenkins Pipeline

1. Open Jenkins
2. Click on **JobCart-AI-Pipeline**
3. View:
   - **Build History** - all runs
   - **Console Output** - logs for current build
   - **Pipeline** - visual stage progression

---

## TROUBLESHOOTING

### Issue: "fatal: not a git repository"
**Solution**: Run `git init` in your project folder

### Issue: "Permission denied" when pushing
**Solution**: 
- Use Personal Access Token instead of password
- OR setup SSH key correctly
- Check credentials: `git remote -v`

### Issue: "The remote already exists"
**Solution**: 
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/jobcart-ai.git
```

### Issue: Files not showing on GitHub
**Solution**:
```powershell
git status  # Check if files are staged
git add .   # Stage all files
git commit -m "Add files"
git push origin main
```

### Issue: .env.local showing on GitHub (Security Issue!)
**Solution**:
```powershell
git rm --cached .env.local
git commit -m "Remove .env.local from tracking"
git push origin main
```
Then add to `.gitignore` if not already there.

---

## Useful Git Commands Reference

```powershell
# Check current status
git status

# View commit history
git log --oneline

# View branches
git branch -a

# Create new branch
git checkout -b feature/new-feature

# Switch branch
git checkout main

# View remote URLs
git remote -v

# Remove a file from git (but keep locally)
git rm --cached filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## Production Environment Variables

When deploying to production via Jenkins, add these secrets to Jenkins:

1. **Manage Jenkins** → **Manage Credentials**
2. Add credentials:
   - `REACT_APP_ANTHROPIC_API_KEY` - Your Anthropic API key
   - `docker-hub-credentials` - Docker Hub username/password
   - `production-ssh-key` - SSH key for production server

These will be injected into the pipeline automatically.

---

## Next Steps After First Push

1. ✅ Verify files on GitHub
2. ✅ Add Jenkins credentials
3. ✅ Create Jenkins pipeline job
4. ✅ Setup GitHub webhook
5. ✅ Make a test commit and verify pipeline runs
6. ✅ Monitor console output in Jenkins
7. ✅ Check deployed app in production

---

## Quick Command Summary

```powershell
# One-time setup
cd c:\Users\saira\allinone\Downloads\jobcart-ai-app
git init
git config user.email "your-email@example.com"
git config user.name "Your Name"
git add .
git commit -m "Initial commit: JobCart AI"
git remote add origin https://github.com/YOUR_USERNAME/jobcart-ai.git
git branch -M main
git push -u origin main

# For updates
git add .
git commit -m "Your message"
git push origin main
```

---

**You're all set! 🚀 Push your code and setup Jenkins to deploy to production!**
