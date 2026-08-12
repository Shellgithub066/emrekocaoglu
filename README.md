# Emre Kocaoğlu — Personal Portfolio

Professional portfolio website with animated constellation starfield background.

## Local Development

```bash
cd personal-site
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Deploy to Render

### Option 1: Blueprint (render.yaml)

1. Push this folder to a GitHub repository
2. Go to [render.com](https://render.com) → **New** → **Blueprint**
3. Connect your repository
4. Render will auto-detect `render.yaml` and deploy

### Option 2: Manual Static Site

1. Go to [render.com](https://render.com) → **New** → **Static Site**
2. Connect your GitHub repository
3. Configure:
   - **Root Directory:** `personal-site` (if repo root is parent) or leave empty if this is the repo root
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Add a **Rewrite Rule:**
   - Source: `/*`
   - Destination: `/index.html`
5. Click **Create Static Site**

Your site will be live at `https://your-app-name.onrender.com`

## Custom Domain

In Render dashboard → your site → **Settings** → **Custom Domains**, add your domain.

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Canvas-based constellation animation
- Responsive design
