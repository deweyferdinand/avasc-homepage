import fs from "node:fs";
import assert from "node:assert/strict";
import { detailRoutes } from "./generate-pages.mjs";
import { programmes } from "../src/admissionsData.js";
import { searchSite, prioritySearchItems } from "../src/search.js";
import { founder, management, officials, managementAnchor, managementProfileHref, managementPortrait, legacyManagementDestination } from "../src/managementData.js";
import { administrationSections, administrationHref } from "../src/administrationData.js";
import { tamilText } from "../src/language.js";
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
const queries={fees:"/admissions#fees",hostel:"/hostel",syllabus:"/student-services#syllabus",result:"/student-services#examinations",principal:"/management/principal",NAAC:"/quality#naac",MBA:"/programmes/mba","B.Com Bank Management":"/programmes/bcom-bank-management","MBA fees":"/programmes/mba#fees","MBA tuition":"/programmes/mba#fees","hostel fees":"/hostel#admission","admission form":"/admissions#enquiry","MBA eligibility":"/programmes/mba#eligibility","MBA syllabus":"/programmes/mba#subjects","MBA careers":"/programmes/mba#careers","revaluation form":"/student-services#forms","college management":"/about#management","college leadership":"/about#management","Bishop of Tanjore":"/management/bishop","Secretary and Correspondent":"/management/secretary",administrator:"/management/administrator","John Zacharias":"/management/secretary"};
Object.assign(queries,{Chairman:"/management/bishop",Founder:"/about#founder","Devadass Ambrose":"/about#founder"});
Object.assign(queries,{Administration:"/about#administration",Officials:"/about#officials",Organogram:"/about?administration=organogram#administration","Academic Council":"/about?administration=academic-council#administration"});
Object.assign(queries,{"Vice Principal":"/officials/vice-principal-dean-of-science","Vice Principle":"/officials/vice-principal-dean-of-science","Dean of Science":"/officials/vice-principal-dean-of-science","Dean of Arts":"/officials/dean-of-arts","Dean of Infrastructure":"/officials/dean-of-infrastructure-robert"});
for(const [q,expected] of Object.entries(queries)){
 assert.equal(searchSite(prioritySearchItems,q)[0]?.href,expected,q);
}
assert.ok(!searchSite(prioritySearchItems,"MBA").some(x=>x.href==="/programmes/bcom-bank-management"));
for(const image of ["avasc-job-fair-students.jpg","avasc-media-studio.jpg","avasc-hostel.jpg","avasc-job-fair-2025.jpg","avasc-annual-day-2023.jpg"]) assert.ok(fs.existsSync("dist/images/"+image),image);
assert.equal(searchSite(prioritySearchItems,"zzzzinvalidquery").length,0);
assert.deepEqual(management.map(person=>person.role),["Bishop","Secretary","Principal","Administrator"]);
assert.equal(management[0].office,"Chairman");
assert.deepEqual(administrationSections.map(item=>item.title),["Board of Management","Governing Body","Academic Council","College Council","IQAC","Organogram"]);
assert.equal(new Set(administrationSections.map(administrationHref)).size,6);
assert.ok(fs.existsSync("dist"+founder.photo),"Founder portrait");
assert.equal(legacyManagementDestination("/staff","#leadership"),"/about#management");
assert.equal(legacyManagementDestination("/staff","#management"),"/about#management");
assert.equal(legacyManagementDestination("/staff","#departments"),null);
assert.equal(legacyManagementDestination("/about","#leader-principal"),null);
for(const person of management){
 const anchor="#"+managementAnchor(person);
 assert.equal(legacyManagementDestination("/staff/",anchor),"/about"+anchor);
 assert.ok(fs.existsSync("dist"+managementPortrait(person)),person.role);
 if(person.officePhoto) assert.ok(fs.existsSync("dist"+person.officePhoto),person.role+" office photograph");
 assert.ok(fs.existsSync("dist"+managementProfileHref(person)+"/index.html"),person.role+" profile page");
 assert.ok(person.qualifications&&person.profile&&person.message&&person.profileSources.length,person.role+" profile content");
}
assert.deepEqual(officials.map(person=>person.role),["Vice Principal & Dean of Science","Dean of Arts","Dean of Infrastructure","Dean of Infrastructure"]);
assert.equal(new Set(officials.map(managementAnchor)).size,4);
for (const [query, expected] of Object.entries({"கட்டணம்":"/admissions#fees","விடுதி":"/hostel","தேர்வு முடிவுகள்":"/student-services#examinations","முதல்வர்":"/management/principal","கலைப் புல முதன்மையர்":"/officials/dean-of-arts"})) {
 assert.equal(searchSite(prioritySearchItems,query)[0]?.href,expected,query);
}
for (const programme of programmes) for (const text of [programme.title,programme.eligibility,...programme.topics,...programme.careers]) {
 assert.ok(/[\u0B80-\u0BFF]/u.test(tamilText(text)),"Missing Tamil programme text: "+text);
}
for(const person of officials){
 assert.ok(fs.existsSync("dist"+managementProfileHref(person)+"/index.html"),person.role+" profile page");
 assert.equal(config.rewrites.find(r=>r.source===managementProfileHref(person))?.destination,managementProfileHref(person)+"/index.html");
 assert.ok(fs.existsSync("dist"+managementPortrait(person)),person.name+" faculty portrait");
 assert.ok(person.name&&person.qualifications&&person.profile,person.role+" confirmed profile");
 assert.equal(legacyManagementDestination("/staff","#"+managementAnchor(person)),null);
}
for(const [route,profile] of [["/principal","principal"],["/correspondent","secretary"],["/administrator","administrator"]]){
 assert.equal(config.redirects.find(r=>r.source===route)?.destination,"/management/"+profile);
}
for(const q of Object.keys(queries)){const hits=searchSite(prioritySearchItems,q);assert.equal(new Set(hits.map(x=>x.href)).size,hits.length,q+" duplicate destinations");}
console.log("PASS: "+Object.keys(detailRoutes).length+" native detail routes, "+config.redirects.length+" legacy redirects, "+Object.keys(queries).length+" search regression queries, 29 unique programmes, 5 campus images, management order, four management and four Officials profile pages, Tamil programme and search coverage, Chairman designation, Founder portrait and legacy bookmarks.");

const roster=JSON.parse(fs.readFileSync("src/staff.json","utf8"));
assert.equal(roster.length,18);
const members=roster.flatMap(d=>d.members);
assert.equal(members.length,135);
assert.equal(members.filter(m=>m.portrait).length,120);
assert.equal(members.filter(m=>!m.portrait).length,15);
for(const d of roster){
 const serials=d.members.map(m=>m.serial);
 assert.equal(new Set(serials).size,serials.length,d.department+" serials");
 const photos=d.members.filter(m=>m.portrait);
 assert.equal(photos.length,d.photoCount,d.department+" photo count");
 assert.deepEqual(photos.map(m=>m.portrait.tile),photos.map((_,i)=>i),d.department+" atlas ordering");
 assert.equal(new Set(photos.map(m=>m.portrait.file)).size,photos.length,d.department+" duplicate filenames");
 for(const m of photos){
  if(!["Physical Education","Library"].includes(d.department)){
   assert.equal(Number(m.portrait.file.match(/(\d+)\s*\.\w+$/)?.[1]),m.serial,d.department+" "+m.name+" serial match");
  }
 }
 const filename=d.department.toLowerCase().replace(/\s+/g,"-")+".jpg";
 assert.ok(fs.existsSync("dist/staff/"+filename),filename);
}
console.log("PASS: 135 roster entries, 120 matched faculty photos, 15 placeholders, 18 department atlases and serial ordering.");
