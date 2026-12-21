import fs from "node:fs";
import assert from "node:assert/strict";
import { detailRoutes } from "./generate-pages.mjs";
import { programmes } from "../src/admissionsData.js";
import { searchSite, prioritySearchItems } from "../src/search.js";
const config=JSON.parse(fs.readFileSync("vercel.json","utf8"));
assert.equal(programmes.length,29);
assert.equal(new Set(programmes.map(p=>p.href)).size,29);
for (const p of programmes) {
 assert.ok(p.eligibility&&p.topics.length&&p.careers.length);
 assert.ok(fs.existsSync("dist"+p.href+"/index.html"),p.href);
}
for (const route of Object.keys(detailRoutes)) assert.ok(fs.existsSync("dist"+route+"/index.html"),route);
for(const redirect of config.redirects){
 const path=redirect.destination.split("#")[0];
 assert.ok(path==="/"||fs.existsSync("dist"+path+"/index.html"),redirect.source+" -> "+redirect.destination);
 assert.notEqual(redirect.source,path);
}
const queries={fees:"/admissions#fees",hostel:"/hostel",syllabus:"/student-services#syllabus",result:"/student-services#examinations",principal:"/staff#leader-principal",NAAC:"/quality#naac",MBA:"/programmes/mba","B.Com Bank Management":"/programmes/bcom-bank-management","MBA fees":"/programmes/mba#fees","MBA tuition":"/programmes/mba#fees","hostel fees":"/hostel#admission","admission form":"/admissions#enquiry","MBA eligibility":"/programmes/mba#eligibility","MBA syllabus":"/programmes/mba#subjects","MBA careers":"/programmes/mba#careers","revaluation form":"/student-services#forms"};
for(const [q,expected] of Object.entries(queries)){
 assert.equal(searchSite(prioritySearchItems,q)[0]?.href,expected,q);
}
assert.ok(!searchSite(prioritySearchItems,"MBA").some(x=>x.href==="/programmes/bcom-bank-management"));
for(const image of ["avasc-job-fair-students.jpg","avasc-media-studio.jpg","avasc-hostel.jpg","avasc-job-fair-2025.jpg","avasc-annual-day-2023.jpg"]) assert.ok(fs.existsSync("dist/images/"+image),image);
assert.equal(searchSite(prioritySearchItems,"zzzzinvalidquery").length,0);
for(const q of Object.keys(queries)){const hits=searchSite(prioritySearchItems,q);assert.equal(new Set(hits.map(x=>x.href)).size,hits.length,q+" duplicate destinations");}
console.log("PASS: "+Object.keys(detailRoutes).length+" native detail routes, "+config.redirects.length+" legacy redirects, "+Object.keys(queries).length+" search regression queries, 29 unique programmes and 5 campus images.");
