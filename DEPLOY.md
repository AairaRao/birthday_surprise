# Deploy Your Eisha Birthday Website

Choose one of these free options:

---

## Option 1: Netlify (Easiest – Drag & Drop)

1. Go to **[https://app.netlify.com/drop](https://app.netlify.com/drop)**
2. Sign up or log in (free)
3. **Drag and drop** your entire `eisha` folder onto the page
4. Netlify will give you a live URL (e.g. `random-name-123.netlify.app`)
5. You can change the site name in Site settings → Domain management

---

## Option 2: Surge (Command Line)

1. Open **PowerShell** or **Command Prompt**
2. Run:
   ```
   cd c:\Users\hp\OneDrive\Desktop\eisha
   npx surge .
   ```
3. When prompted, enter your **email** and create a **password** (first time only)
4. You'll get a URL like `eisha.surge.sh`

---

## Option 3: GitHub Pages (Free, Permanent)

1. Create a **GitHub account** at [github.com](https://github.com) if you don't have one
2. Create a **new repository** (e.g. `eisha-birthday`)
3. In your project folder, run:
   ```
   cd c:\Users\hp\OneDrive\Desktop\eisha
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/eisha-birthday.git
   git push -u origin main
   ```
4. Go to your repo → **Settings** → **Pages**
5. Under "Source", select **main** branch → Save
6. Your site will be at `https://YOUR_USERNAME.github.io/eisha-birthday`

---

## Important: Audio File

Your `happybirthday.mp3` is included and will work when deployed. Make sure it stays in the same folder as `index.html`.
