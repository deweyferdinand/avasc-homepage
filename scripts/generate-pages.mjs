import fs from "node:fs";
import path from "node:path";
import { programmes } from "../src/admissionsData.js";
import { collegeProfiles, managementProfileHref, profileName, profileGroup } from "../src/managementData.js";
export const detailRoutes = {
  "/programmes": "Programmes", "/admissions": "Admissions", "/campus": "Campus life",
  "/hostel": "Hostel accommodation", "/placements": "Careers and placements",
  "/research": "Research", "/news": "News and notices", "/student-services": "Student services",
  "/quality": "IQAC and NAAC", "/contact": "Contact AVASC", "/alumni": "Alumni",
  ...Object.fromEntries(programmes.map(p=>[p.href,p.title])),
  ...Object.fromEntries(collegeProfiles.map(person=>[managementProfileHref(person),profileName(person)+" | "+profileGroup(person)])),
};
export function generatePages() {
 const pages=[];
 for(const [route,title] of Object.entries(detailRoutes)) {
   const dir=route.slice(1);
   fs.mkdirSync(dir,{recursive:true});
   const file=path.join(dir,"index.html");
   fs.writeFileSync(file,`<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#123c33" />
<meta name="robots" content="noindex, nofollow" />
<meta name="description" content="${title} at Annai Vailankanni Arts and Science College, Thanjavur." />
<link rel="icon" type="image/png" href="/favicon.png" />
<title>${title} | AVASC College</title>
</head>
<body><div id="root" data-page="detail"></div><script type="module" src="/src/main.jsx"></script></body>
</html>`);
   pages.push(file.replaceAll("\\","/"));
 }
 return pages;
}
