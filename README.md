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

The homepage links to dedicated destination pages, with a responsive navigation menu, site-wide search and college information. The hero uses a rendering based on the supplied campus photograph; heritage artwork is separate from photographs of campus activities. The college banner and favicon are bundled locally. Google Fonts supplies the display and body fonts, with local fallbacks.

The source marked the homepage as provisional and disabled search indexing. This version preserves that setting in the robots meta tag in `index.html` and in `public/robots.txt`. Review both when the college is ready for search engines to index the site.

## December 2026 content and migration release

The Vercel site has dedicated admissions, programme directory (29 programme pages), campus, hostel, news, placements, research, student-services, quality, contact and alumni pages. Programme data, dated notices, fee/status facts and placement evidence are maintained in `src/admissionsData.js`. Detail views are in `src/DetailPage.jsx`; ranked whole-token search is in `src/search.js`. The build generates route-specific HTML shells with `scripts/generate-pages.mjs`. Legacy routes are listed in `scripts/generate-vercel.mjs` and materialized in `vercel.json` (run the generator after editing aliases).

Validation: `npm run build` then `node scripts/check-site.mjs`. Preserve the provisional noindex settings until the college approves launch.

Historical facts come from the official college site, its 2023 SSR and 2024 NIRF submission, and Bharathidasan University regulations. Programme subjects and careers are indicative, not exact syllabi or guaranteed placements. 2027–28 dates, available seats, complete tuition/hostel fees and current placement numbers need client verification. Do not enable an application CTA that implies admissions are open until confirmed.

Campus photos are from the official gallery, hostel and media-studio pages. The media studio image is an official facilities poster. Older galleries, ERP/LMS, documents and detailed committee records remain linked to their external official systems, clearly marked. Before moving the original domain, archive the old site and PDFs, verify every external URL and coordinate the original domain's DNS/hosting. Redirect aliases on the Vercel host alone do not redirect requests to the original domain.

## Dewey UX maintenance (21 December 2026)

Compound search queries now link to programme sections, hostel admission, forms and other specific destinations. Search results are grouped and duplicate destinations removed. The programme enquiry CTA preselects the relevant programme on the admissions page. The enquiry form prepares an email draft locally; it has no server submission or database. The next intake status, complete fees and vacancies remain unconfirmed. The placement table has keyboard access and a scroll hint; the news archive is distinct from verified current notices. Direct university results and five published examination PDF links replace the generic old downloads link. Existing campus photos are displayed at appropriate sizes and faculty portraits remain mapped by serial number.
