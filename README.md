# chetanjagan.github.io

Personal portfolio of Chetan Jagannatha. A single static page (`index.html`) plus images in `img/`. No build step, no server, no dependencies.

## Deploy on GitHub Pages

1. On GitHub, create a **new public repository** named exactly `chetanjagan.github.io`.
   Using this exact name makes the site live at the root address, `https://chetanjagan.github.io/`.
   Your existing Parda demo keeps working at `https://chetanjagan.github.io/Parda/`.
2. Push these files from the unzipped folder:

   ```bash
   cd chetanjagan.github.io
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/chetanjagan/chetanjagan.github.io.git
   git push -u origin main
   ```

3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
4. Wait a minute or two, then open `https://chetanjagan.github.io/`. Tick **Enforce HTTPS** on the same settings page once it becomes available.

GitHub hosts the site around the clock for free. There is nothing to keep running.

## Updating the site

Edit `index.html` (all text lives there), then:

```bash
git add .
git commit -m "Describe the change"
git push
```

GitHub redeploys automatically within a minute or two. Check progress under the repository's **Actions** tab.

## What's included

| File | Purpose |
|---|---|
| `index.html` | The whole site: content, styles and scripts |
| `img/*_a.jpg`, `img/*_b.jpg` | Parda before and after examples (synthetic documents, faces pixelated) |
| `img/og.jpg` | Preview image shown when the link is shared on LinkedIn, WhatsApp and similar |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Security

The site is static, so there is no backend, database, login or form to attack. The page itself is hardened as follows:

- **Content Security Policy** (a meta tag in `index.html`). The page may only load its own files plus Google Fonts. It cannot send data anywhere (`connect-src 'none'`), cannot be framed into other pages' forms, and cannot run scripts from other sites. If you later add a script or image from another host, add that host to this policy or it will be blocked.
- **External links** open in a new tab with `rel="noopener"`, and the referrer policy keeps full page URLs private.
- **Personal data**: the site shows your email address but deliberately not your phone number. Expect some spam to that address; a filter or a separate address for the site helps.
- **No secrets**: never commit API keys, tokens, `.env` files or private documents to this repository. Everything in a public repo is public, including its history.

Protect the GitHub account itself, since whoever controls it controls the site:

- Turn on **two-factor authentication** (Settings → Password and authentication).
- Under **Settings → Branches**, add a protection rule for `main` if anyone else is ever given access.
- Optional: under **Settings → Pages**, verify a custom domain if you add one, to prevent domain takeover.
