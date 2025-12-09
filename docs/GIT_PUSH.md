# GitHub Push Guide

This document shows step-by-step commands to initialize a git repository and push your code to GitHub. These commands use PowerShell syntax (Windows).

1) Initialize a repository (single repo containing backend and frontend)

```powershell
cd d:\Rabi_project
git init
git add .
git commit -m "Initial commit: backend + frontend scaffolds"
```

2) Create a repository on GitHub
- Use the GitHub website to create a new repository named e.g. `car-accessories-site`.
- Do NOT initialize with a README when creating if you've already committed locally.

3) Add remote and push

```powershell
# replace <your-remote-url> with the HTTPS or SSH URL from GitHub
git remote add origin https://github.com/youruser/car-accessories-site.git
git branch -M main
git push -u origin main
```

4) Common next steps
- Create feature branches: `git checkout -b feat/product-crud`
- Commit often with clear messages
- Use `.gitignore` to exclude `/vendor`, `/node_modules`, `.env`, and build artifacts

5) If you want separate repos for `frontend` and `backend` instead
- `cd backend; git init; ...` and push to `youruser/backend-repo`
- `cd frontend; git init; ...` and push to `youruser/frontend-repo`

Security note: never push the `.env` file or secrets. Add them to `.gitignore`.
