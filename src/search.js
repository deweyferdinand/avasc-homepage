import { programmes, notices, documents } from "./admissionsData.js";
import { founder, management, officials, managementProfileHref } from "./managementData.js";
import { administrationSections, administrationHref } from "./administrationData.js";
import { tamilText } from "./language.js";
const degrees = [
  [/\b(?:m\.?\s*b\.?\s*a)\b\.?/g,"mba"], [/\b(?:b\.?\s*b\.?\s*a)\b\.?/g,"bba"],
  [/\b(?:b\.?\s*c\.?\s*a)\b\.?/g,"bca"], [/\b([bm])\.?\s*com\b\.?/g,"$1com"],
  [/\b([bm])\.?\s*sc\b\.?/g,"$1sc"], [/\b([bm])\.?\s*a\b\.?/g,"$1a"], [/\bph\.?\s*d\b\.?/g,"phd"],
];
export function normalize(value="") {
  let s=String(value).toLowerCase().normalize("NFKD").replace(/\p{M}/gu,"");
  for(const [pattern,replacement] of degrees) s=s.replace(pattern,replacement);
  return s.replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
const synonymGroups=[["fee","fees","tuition","cost","charges"],["result","results","marks","examination","exams"],["hostel","accommodation","residence"],["syllabus","syllabi","curriculum","subjects"],["admission","admissions","apply","application","enrolment"],["placement","placements","recruitment"],["faculty","staff","teachers"],["naac","accreditation"],["scholarship","scholarships","financial aid"],["seat","seats","vacancy","vacancies","availability"],["eligibility","requirements","entry"],["career","careers","jobs"],["form","forms"]];
const variants=word=>synonymGroups.find(g=>g.includes(word))||[word];
const scoreToken=(tokens,query)=>tokens.includes(query)?5:variants(query).some(v=>tokens.includes(v))?3:query.length>=3&&tokens.some(t=>t.startsWith(query))?1:0;
export function searchSite(items,query) {
  const q=normalize(query), terms=q.split(" ").filter(Boolean);
  if(!terms.length)return items.slice(0,6);
  const seen=new Set();
  return items.map((item,index)=>{
    if(item.intent && (!terms.some(term=>item.intent.some(word=>variants(term).includes(word))) || !terms.some(term=>normalize(item.programmeTitle).split(" ").includes(term))))return null;
    const tamilQuery=/[\u0B80-\u0BFF]/u.test(q);
    const title=normalize(tamilQuery?tamilText(item.title):item.title), details=normalize(item.detail+" "+(item.keywords||"")+(tamilQuery?" "+tamilText(item.detail)+" "+tamilText(item.title):""));
    const tokens=title.split(" "), info=details.split(" ");
    let score=0;
    for(const term of terms){
      const s=scoreToken(tokens,term)*10+scoreToken(info,term);
      if(!s)return null;
      score+=s;
    }
    if(title===q)score+=1000;
    else if(title.startsWith(q+" "))score+=100;
    return {item,score,index};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.index-b.index).map(({item})=>item)
    .filter(item=>{const key=item.href;if(seen.has(key))return false;seen.add(key);return true;});
}
export function groupSearchResults(results) {
  const groups=new Map();
  for (const item of results) {
    const category=item.href.startsWith('/programmes')?'Programmes':item.href.startsWith('/staff')?'Faculty & staff':/^\/(admissions|hostel|student-services)/.test(item.href)?'Admissions & student services':'College information';
    if(!groups.has(category))groups.set(category,[]);
    groups.get(category).push(item);
  }
  return [...groups].map(([title,items])=>({title,items}));
}
export const prioritySearchItems=[
 {title:"Fees and tuition",href:"/admissions#fees",detail:"Admissions · published fees",keywords:"cost charges miscellaneous admission fee"},
 {title:"Examination results",href:"/student-services#examinations",detail:"Results, ERP and university examinations"},
 {title:"Examination forms",href:"/student-services#forms",detail:"Condonation, retotalling, revaluation, transparency and semester examination application PDFs",keywords:"exam downloads form photocopy"},
 {title:"Syllabus and curriculum",href:"/student-services#syllabus",detail:"University syllabi and subject regulations"},
 {title:"Hostel accommodation",href:"/hostel",detail:"Campus residence and hostel admission"},
 {title:"Hostel fees and admission",href:"/hostel#admission",detail:"Room availability, mess charges and hostel form",intent:["fees","admission","form"],programmeTitle:"hostel accommodation residence"},
 {title:"College Management",href:"/about#management",detail:"Bishop, Secretary and Correspondent, Principal and Administrator",keywords:"college leadership governance administration"},
 ...management.map(person=>({title:person.designation||person.role,href:managementProfileHref(person),detail:[person.name,person.office,"College Management"].filter(Boolean).join(" · "),keywords:person.role})),
 {title:"Founder",href:"/about#founder",detail:founder.name+" · "+founder.designation,keywords:"founding college history"},
 {title:"Administration",href:"/about#administration",detail:"College governance, councils and organogram"},
 ...administrationSections.map(item=>({title:item.title,href:administrationHref(item),detail:"College administration",keywords:item.id})),
 {title:"Officials",href:"/about#officials",detail:"College officials"},
 ...officials.map(person=>({title:person.role,href:managementProfileHref(person),detail:[person.name,"College officials"].filter(Boolean).join(" - "),keywords:person.slug+" "+(person.slug.startsWith("vice-principal")?"vice principle":"")})),
 {title:"NAAC accreditation",href:"/quality#naac",detail:"A+ grade, quality assurance and reports"},
 {title:"IQAC",href:"/quality#iqac",detail:"Internal Quality Assurance Cell"},
 {title:"Admission status and application",href:"/admissions#apply",detail:"Dates, next intake, application and enquiry"},
 {title:"Admission form and enquiry",href:"/admissions#enquiry",detail:"Ask about the next intake and application form"},
 {title:"Documents for admission",href:"/admissions#documents",detail:"Application checklist certificates"},
 {title:"Seats and availability",href:"/admissions#seats",detail:"Historical intake and current vacancy enquiries"},
 {title:"Campus facilities and gallery",href:"/campus",detail:"Labs studio library sports students hostel"},
 {title:"Placement outcomes",href:"/placements#outcomes",detail:"Historical verified placement data"},
 {title:"News and notices",href:"/news",detail:"Dated announcements and events"},
 ...notices.map(n=>({title:n.title,href:n.href,detail:n.date+" · "+n.type,keywords:n.text})),
 {title:"Admission document checklist",href:"/admissions#documents",detail:"Transfer certificate, marksheets and other admission documents",keywords:documents.join(" ")},
 ...programmes.map(p=>({title:p.title,href:p.href,detail:p.level+" · "+p.duration,keywords:p.topics.join(" ")})),
 ...programmes.flatMap(p=>[
   {anchor:"fees",title:"fees and seats",intent:["fees","seats"],detail:"Published fee components and seat availability"},
   {anchor:"eligibility",title:"eligibility",intent:["eligibility"],detail:"Entry requirements"},
   {anchor:"subjects",title:"subjects and syllabus",intent:["subjects","syllabus"],detail:"Indicative subject areas and university curriculum"},
   {anchor:"careers",title:"careers",intent:["careers"],detail:"Possible career pathways"},
 ].map(s=>({title:p.title+" "+s.title,href:p.href+"#"+s.anchor,detail:s.detail,intent:s.intent,programmeTitle:p.title}))),
];
