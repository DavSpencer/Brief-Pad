# Brief Pad — Logo Design Prompt Generator

A single-page Cloudflare Worker. It serves a form (brand name, audience, palette, industry) and generates the full logo design prompt entirely in the browser — nothing is sent to a server or stored anywhere.

There's no build step and no dependencies. `src/index.js` is the whole app: it returns the HTML/CSS/JS as a `Response`.

## Deploy from GitHub — no Wrangler CLI needed

Cloudflare Workers can build and deploy directly from a connected GitHub repo using **Workers Builds** in the dashboard.

1. **Push this folder to a GitHub repo.**
   ```bash
   git init
   git add .
   git commit -m "Brief Pad"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

2. **In the Cloudflare dashboard:** go to **Workers & Pages → Create → Workers → Import a repository** (or **Connect to Git** if you're editing an existing Worker).

3. **Authorize GitHub** and select the repo you just pushed.

4. Cloudflare auto-detects `wrangler.toml` and reads the build settings from it — you don't need to set a build command; leave it blank (there's nothing to compile).

5. Click **Save and Deploy**. Cloudflare will build and deploy the Worker, and give you a `*.workers.dev` URL.

6. **Every future push to `main` auto-deploys** — that's the whole point of the Git integration. No local `wrangler deploy` required.

### Custom domain (optional)
In the Worker's dashboard page → **Settings → Domains & Routes → Add**, attach your own domain or subdomain once deployed.

## Local preview (optional)
If you ever want to preview locally, `npx wrangler dev` works without installing anything globally (npx fetches Wrangler on the fly) — but it's entirely optional; the GitHub → dashboard flow above doesn't need it.

## Project structure
```
.
├── src/
│   └── index.js      # Worker: returns the full HTML/CSS/JS app
├── wrangler.toml      # Worker name, entry point, compatibility date
├── package.json        # metadata only — no dependencies
└── README.md
```
