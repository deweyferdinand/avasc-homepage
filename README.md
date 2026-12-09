# AVASC college homepage

This is the standalone React version of the supplied Figma Make homepage for Annai Vailankanni Arts and Science College. Edit the page content in `src/App.jsx`, the responsive layout in `src/index.css`, and the college images in `public/`.

## Publish on Vercel

1. Sign in to the Vercel account that should own the site and open [Vercel Drop](https://vercel.com/drop).
2. Drop the project ZIP onto the page. You can also select the extracted folder containing `package.json`.
3. Choose your team, enter a project name such as `avasc-homepage`, and select **Deploy**.
4. Open the production URL that Vercel displays when the deployment is ready.

The project includes these build settings in `vercel.json`.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Folder containing `package.json` |
| Node.js | 22.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

For automatic deployments after edits, put the extracted source in a Git repository and connect it under your Vercel project's Git settings.

## Run locally

With Node.js 22 and npm installed, open a terminal in the extracted project folder.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To preview the production files, run these commands in the same folder.

```sh
npm run build
npm run preview
```

## What the homepage includes

The mobile menu and section links work within one page. As in the original, Search opens an availability notice. Admissions dates, service URLs, campus photographs, and contact details are marked as pending in the page content. The supplied college banner and favicon are bundled locally. Google Fonts supplies the display and body fonts, with local fallbacks.

The source marked the homepage as provisional and disabled search indexing. This version preserves that setting in the robots meta tag in `index.html` and in `public/robots.txt`. Review both when the college is ready for search engines to index the site.
