import fs from "node:fs";
import { detailRoutes } from "./generate-pages.mjs";
const legacy={
 "/home":"/", "/admission":"/admissions", "/courses":"/programmes", "/programmes-offered":"/programmes",
 "/departments":"/staff#departments", "/college-profile":"/about#profile", "/history":"/about#history",
 "/vision-and-mission":"/about#mission", "/chronology":"/about#history",
 "/principal":"/management/principal", "/administrator":"/management/administrator", "/correspondent":"/management/secretary",
 "/officials/dean-of-infrastructure":"/about#officials",
 "/management-board":"/resources#governance", "/administrative-body":"/resources#governance",
 "/facilities":"/campus#facilities", "/media-studio":"/campus#facilities", "/gallery":"/campus#gallery",
 "/nss":"/campus#activities", "/ncc":"/campus#activities", "/yrc":"/campus#activities", "/ccc":"/campus#activities",
 "/gender-champion-club":"/campus#activities", "/uba":"/campus#activities", "/sports":"/campus#activities",
 "/placement-cell":"/placements", "/press-news":"/news",
 "/downloads":"/student-services#examinations", "/results":"/student-services#examinations", "/syllabus":"/student-services#syllabus", "/library":"/campus#facilities",
 "/scholarship":"/student-services#scholarships", "/students-support-committee":"/student-services#student-support",
 "/grievance-redressal-committee":"/student-services#student-support", "/sc-st-committee":"/resources#student-support",
 "/bc-obc-committee":"/resources#student-support", "/anti-ragging-committee":"/resources#student-support",
 "/anti-drug-committee":"/resources#student-support", "/anti-sexual-harassment-cell":"/resources#student-support",
 "/internal-complaints-committee":"/resources#student-support",
 "/iqac":"/quality#iqac", "/naac":"/quality#naac", "/rti":"/quality#disclosures", "/contacts":"/contact", "/alumni/reg":"/alumni",
};
const config={
 "$schema":"https://openapi.vercel.sh/vercel.json",framework:"vite",installCommand:"npm ci",buildCommand:"npm run build",outputDirectory:"dist",
 redirects:Object.entries(legacy).map(([source,destination])=>({source,destination,permanent:false})),
 rewrites:["/about","/staff","/resources",...Object.keys(detailRoutes).filter(p=>!p.startsWith("/programmes/"))].map(source=>({source,destination:source+"/index.html"})).concat([{source:"/programmes/:slug",destination:"/programmes/:slug/index.html"}])
};
fs.writeFileSync("vercel.json",JSON.stringify(config,null,2)+"\n");

