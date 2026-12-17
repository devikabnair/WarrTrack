# WarrTrack

A minimal dark-themed static frontend template for **WarrTrack – Warranty and Receipt Management System**.

## Pages
- `index.html` – landing page with login, registration and feature links
- `login.html` and `register.html` – demo authentication forms
- `products.html`, `receipts.html`, `warranties.html`, `reminders.html` – module placeholder pages
- `dashboard.html`, `admin.html`, `forgot-password.html`, `about.html`

All navigation uses regular relative HTML links (`<a href="...">`). This is a frontend-only template: forms show a demo message and no data is stored. Connect the pages to your MERN backend to enable real authentication, database operations, uploads and notifications.

## Run in VS Code
1. Extract the ZIP.
2. Open the `WarrTrack` folder in VS Code (`File > Open Folder`).
3. Install the **Live Server** extension (if needed).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a browser.

## Push to GitHub
Create an empty repository on GitHub named `WarrTrack` (do not add a README if you already have this one). Then open the VS Code terminal in this folder and run:

```bash
git init
git add .
git commit -m "Add WarrTrack frontend template"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/WarrTrack.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git says the remote already exists, use:
```bash
git remote set-url origin https://github.com/YOUR-USERNAME/WarrTrack.git
git push -u origin main
```

## Optional: publish with GitHub Pages
On GitHub, open **Settings > Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save. Your site will be available at `https://YOUR-USERNAME.github.io/WarrTrack/` after deployment.
