# AVASC college homepage

This is the standalone React version of the supplied Figma Make homepage for Annai Vailankanni Arts and Science College. Edit the page content in `src/App.jsx`, the responsive layout in `src/index.css`, and the college images in `public/`.

## Edit and publish from VS Code

1. Open the `avasc-homepage` Git folder in VS Code. On another computer, use **Git: Clone** with [the GitHub repository](https://github.com/deweyferdinand/avasc-homepage).
2. Run the local preview as described below. Edit `src/App.jsx` or `src/index.css` and save to see your changes in the preview.
3. When you want to publish, open **Source Control**, review and stage the files you want to include, enter a commit message, and select **Commit**.
4. Select **Sync Changes** or **Push** on the `main` branch. Vercel builds that commit and updates the [live homepage](https://avasc-homepage.vercel.app/) when the deployment succeeds.

The project includes these build settings in `vercel.json`.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Folder containing `package.json` |
| Node.js | 22.x |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

You can follow the build status and logs in the project's [Vercel deployments](https://vercel.com/dewey-ferdinands-projects/avasc-homepage/deployments).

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

The mobile menu and section links work within one page. Search opens an availability notice. Admissions dates, service URLs and contact details are marked as pending. The hero is an AI rendering based on the supplied campus photograph. Discover AVASC and Campus Life use original illustrations. Each image in `public/images/` has a 640-pixel and a 1280-pixel version. The college banner and favicon are bundled locally. Google Fonts supplies the display and body fonts, with local fallbacks.

The source marked the homepage as provisional and disabled search indexing. This version preserves that setting in the robots meta tag in `index.html` and in `public/robots.txt`. Review both when the college is ready for search engines to index the site.
