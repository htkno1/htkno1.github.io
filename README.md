# htkno1.github.io — public portfolio

Static portfolio and public project request form, hosted **only** with GitHub Pages at https://htkno1.github.io/.

## Pages

| Page | URL |
|---|---|
| Home | https://htkno1.github.io/ |
| About | https://htkno1.github.io/about/ |
| Projects | https://htkno1.github.io/projects/ |
| Services | https://htkno1.github.io/services/ |
| Request a Project | https://htkno1.github.io/hire/ |

The request form is the **only public contact channel**. No personal email, phone, Zalo or messaging account is published anywhere in this repository.

## Editing

- `index.html`, `about/index.html`, `projects/index.html`, `services/index.html`, `hire/index.html` — page content.
- `assets/css/styles.css` — design system, dark/light mode, responsive layout.
- `assets/data/projects.json`, `assets/data/services.json` — project/service cards (no rebuild needed).
- `assets/js/config.js` — public API base URL for the request form. **Never put secrets here.**
- `sitemap.xml`, `robots.txt`, `manifest.json`, `favicon.svg` — SEO/PWA.

## Deploy

Any push to `main` triggers `.github/workflows/deploy.yml` (GitHub Actions → GitHub Pages). Pages source must be **GitHub Actions**.

Manual check:

```powershell
curl.exe -I https://htkno1.github.io/
curl.exe -I https://htkno1.github.io/hire/
```

## Privacy

All submitted customer data is handled by the private Cloudflare Worker backend (`htkno1/freelance-api`) and stored encrypted in the private `htkno1/freelance-client-inbox` repository. This frontend contains no credentials and no customer data.
