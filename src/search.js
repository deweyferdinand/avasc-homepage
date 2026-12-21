import { programmes, notices, documents } from "./admissionsData.js";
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
const synonymGroups=[["fee","fees","tuition","cost","charges"],["result","results","marks","examination","exams"],["hostel","accommodation","residence"],["syllabus","syllabi","curriculum"],["admission","admissions","apply","application","enrolment"],["placement","placements","recruitment"],["faculty","staff","teachers"],["naac","accreditation"],["scholarship","scholarships","financial aid"]];
const variants=word=>synonymGroups.find(g=>g.includes(word))||[word];
const scoreToken=(tokens,query)=>tokens.includes(query)?5:variants(query).some(v=>tokens.includes(v))?3:query.length>=3&&tokens.some(t=>t.startsWith(query))?1:0;
export function searchSite(items,query) {
  const q=normalize(query), terms=q.split(" ").filter(Boolean);
  if(!terms.length)return items.slice(0,6);
  const seen=new Set();
  return items.map((item,index)=>{
    const title=normalize(item.title), details=normalize(item.detail+" "+(item.keywords||""));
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
    .filter(item=>{const key=item.href+"|"+normalize(item.title);if(seen.has(key))return false;seen.add(key);return true;});
}
export const prioritySearchItems=[
 {title:"Fees and tuition",href:"/admissions#fees",detail:"Admissions · published fees",keywords:"cost charges miscellaneous admission fee"},
 {title:"Examination results",href:"/student-services#examinations",detail:"Results, ERP and university examinations"},
 {title:"Syllabus and curriculum",href:"/student-services#syllabus",detail:"University syllabi and subject regulations"},
 {title:"Hostel accommodation",href:"/hostel",detail:"Campus residence and hostel admission"},
 {title:"Principal",href:"/staff#leader-principal",detail:"Dr A John Peter · college leadership"},
 {title:"NAAC accreditation",href:"/quality#naac",detail:"A+ grade, quality assurance and reports"},
 {title:"IQAC",href:"/quality#iqac",detail:"Internal Quality Assurance Cell"},
 {title:"Admission status and application",href:"/admissions#apply",detail:"Dates, next intake, application and enquiry"},
 {title:"Documents for admission",href:"/admissions#documents",detail:"Application checklist certificates"},
 {title:"Seats and availability",href:"/admissions#seats",detail:"Historical intake and current vacancy enquiries"},
 {title:"Campus facilities and gallery",href:"/campus",detail:"Labs studio library sports students hostel"},
 {title:"Placement outcomes",href:"/placements#outcomes",detail:"Historical verified placement data"},
 {title:"News and notices",href:"/news",detail:"Dated announcements and events"},
 ...notices.map(n=>({title:n.title,href:n.href,detail:n.date+" · "+n.type,keywords:n.text})),
 {title:"Admission document checklist",href:"/admissions#documents",detail:"Transfer certificate, marksheets and other admission documents",keywords:documents.join(" ")},
 ...programmes.map(p=>({title:p.title,href:p.href,detail:p.level+" · "+p.duration,keywords:p.topics.join(" ")})),
];
