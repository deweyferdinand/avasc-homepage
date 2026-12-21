import { programmeCategories } from "./collegeContent.js";

export const sources = {
  college: "https://avasctnj.edu.in/home",
  programmeList: "https://avasctnj.edu.in/programmes-offered",
  selfStudy: "https://avasctnj.edu.in/uploads/docs/ssr-document-avasc.pdf",
  nirf: "https://avasctnj.edu.in/uploads/docs/avasc_nirf-2024.pdf",
  eligibility: "https://bdu.ac.in/academics/docs/Admission-%20Guidelines-UG-PG-2026-2027.pdf",
  syllabi: "https://www.bdu.ac.in/academics/syllabi.php",
  pgRules: "https://bdu.ac.in/academics/syllabi/2026/regulations-2026/PG-Regulations-for-2026-27.pdf",
  phdRules: "https://www.bdu.ac.in/academics/regulations/PhD/PhD-Regulations-2024.pdf",
  placements: "https://avasctnj.edu.in/uploads/reports/placement/Placement_2020-2021.pdf",
};
export const admission = {
  year:"2026–27",
  opened:"22 April 2026",
  cutoff:"30 September / 1 October 2026",
  status:"Published application deadlines have passed",
  next:"The 2027–28 intake dates, current vacancies and programme-level tuition amounts have not been confirmed.",
  phone:"04362-233434",
  phoneHref:"tel:+914362233434",
  email:"office@avasctnj.edu.in",
  mailHref:"mailto:office@avasctnj.edu.in?subject=AVASC%20admission%20enquiry",
};
export const programmeSlug = title => title.toLowerCase().replace(/\./g,"").replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
export const programmeHref = title => "/programmes/" + programmeSlug(title);
const baseUG="Pass Class 12 (Higher Secondary) or a recognized equivalent.";
const mathsUG="Class 12 or equivalent with Mathematics among the core subjects.";
const commerceUG="Class 12 or equivalent with Commerce and Accountancy.";
const commercePG="Bachelor's degree in Commerce, Bank Management, Computer Applications, Financial Management, Business Administration or an accepted related qualification.";
const details = {
 "B.A. Tamil": ["Class 12 with Tamil as a language subject.", "Tamil literature; grammar and linguistics; classical and modern texts; creative writing", "Publishing; translation; media; further study and teaching qualifications", 40],
 "B.A. English": [baseUG, "English literature; prose and poetry; drama; language and communication", "Writing and editing; communications; publishing; further study", 60],
 "B.B.A.": [baseUG, "Management principles; marketing; accounting; human resource management", "Business operations; sales; HR support; MBA and entrepreneurship",120],
 "B.Com.": [commerceUG, "Financial accounting; business law; taxation; economics", "Accounting; banking; audit support; professional qualifications",130],
 "B.Com. (Bank Management)": [commerceUG, "Banking operations; finance; accounting; risk and financial services", "Banking operations; finance administration; insurance; further study",60],
 "B.Com. (Computer Applications)": [commerceUG, "Accounting; commerce; business computing; database and spreadsheet applications", "Accounting systems; business support; finance operations; further study",170],
 "B.C.A.": [mathsUG,"Programming; database systems; software development; computer networks","Software development; IT support; testing; MCA and related study",60],
 "B.Sc. Computer Science": [mathsUG,"Programming; algorithms; database systems; computer architecture","Software development; QA; systems support; postgraduate computing",70],
 "B.Sc. Data Science": ["Class 12 or equivalent; confirm the required Mathematics/Statistics or Computer Science subjects under the current university rules.","Statistics; data analysis; programming; machine learning foundations","Data analyst; business intelligence; analytics support; further study",null],
 "B.Sc. Information Technology": [mathsUG,"Web development; networking; databases; information systems","IT operations; web development; networking support; software testing",30],
 "B.Sc. Mathematics": [mathsUG,"Algebra; calculus; differential equations; statistics","Analytics; banking and examinations; research and further study",60],
 "B.Sc. Physics": ["Class 12 or equivalent with Physics and Mathematics.","Mechanics; electricity and magnetism; optics; practical physics","Laboratory work; technical support; research; further study",40],
 "B.Sc. Chemistry": ["Class 12 or equivalent with Chemistry as a core subject.","Organic chemistry; inorganic chemistry; physical chemistry; laboratory methods","Chemical laboratory work; quality control; research; further study",35],
 "B.Sc. Botany": ["Class 12 or equivalent with Biology and Chemistry.","Plant diversity; plant physiology; genetics; ecology","Plant research; agriculture and horticulture; conservation; further study",40],
 "B.Sc. Zoology": ["Class 12 or equivalent with Biology, or the Botany/Zoology science combination as specified by the university.","Animal diversity; physiology; genetics; ecology","Life-science research; environmental work; aquaculture; postgraduate study",40],
 "B.Sc. Visual Communication": [baseUG,"Visual storytelling; photography; video production; media literacy","Design and media production; photography; digital content; further study",30],
 "M.A. English": ["B.A. English, or a recognized degree with Part II English studied for four semesters; English literature graduates receive preference under BDU rules.","Literary criticism; British and world literature; linguistics; research","Editing; communications; research; teaching qualifications",35],
 "M.Com.": [commercePG,"Advanced accounting; corporate finance; management; research methods","Financial management; accounting; commerce research; professional qualifications",35],
 "M.Com. (Computer Application)": [commercePG,"Advanced commerce; information systems; accounting technology; business analytics","Finance systems; business analytics; accounting operations; further study",null],
 "M.B.A.": ["Recognized bachelor's degree or equivalent, subject to AICTE / Directorate of Technical Education requirements and the applicable selection process.","Marketing; finance; operations; strategy; human resources","Management trainee; operations; marketing; HR; entrepreneurship",null],
 "M.Sc. Mathematics": ["Bachelor's degree in Mathematics or approved equivalent; see BDU postgraduate regulations.","Linear algebra; real analysis; differential equations; optimization","Quantitative analysis; research; postgraduate teaching qualifications",35],
 "M.Sc. Computer Science": ["B.Sc. Computer Science, Information Technology, Software Development, BCA or an accepted equivalent qualification.","Algorithms; advanced programming; databases; computing research","Software engineering; systems analysis; research; doctoral study",null],
 "M.Sc. Physics": ["Bachelor's degree in Physics or accepted equivalent; see BDU postgraduate regulations.","Classical mechanics; mathematical physics; electronics; experimental methods","Research; instrumentation; technical roles; doctoral study",null],
 "M.Sc. Chemistry": ["Bachelor's degree in Chemistry or accepted equivalent; see BDU postgraduate regulations.","Advanced organic, inorganic and physical chemistry; analytical methods","Quality assurance; chemical research; laboratory operations; doctoral study",null],
 "M.Sc. Zoology": ["Bachelor's degree in Zoology or an accepted related qualification; confirm current university rules.","Animal physiology; developmental biology; ecology; molecular biology","Life-science research; conservation; laboratory work; doctoral study",null],
 "Ph.D. English": ["Relevant recognized master's degree, ordinarily at least 55% (applicable relaxations under BDU Ph.D. regulations); university research admission procedure applies.","Research methodology; literary and language research; thesis","Academic research; higher education; scholarly publishing",null],
 "Ph.D. Commerce": ["Relevant recognized master's degree, ordinarily at least 55% (applicable relaxations under BDU Ph.D. regulations); university research admission procedure applies.","Research methodology; commerce and finance research; thesis","Academic research; higher education; applied business research",null],
 "Ph.D. Mathematics": ["Relevant recognized master's degree, ordinarily at least 55% (applicable relaxations under BDU Ph.D. regulations); university research admission procedure applies.","Mathematical research; methodology; scholarly analysis; thesis","Academic research; quantitative research; higher education",null],
 "Ph.D. Computer Science": ["Relevant recognized master's degree, ordinarily at least 55% (applicable relaxations under BDU Ph.D. regulations); university research admission procedure applies.","Research methods; computing research; scholarly analysis; thesis","Research and development; higher education; advanced technology research",null],
};
export const programmes = programmeCategories.flatMap((category, index) => category.courses.map(title => {
  const [eligibility,topics,careers,historicalSeats] = details[title];
  return {title,slug:programmeSlug(title),href:programmeHref(title),level:category.title,duration:category.duration,kind:["ug","pg","phd"][index],eligibility,topics:topics.split("; "),careers:careers.split("; "),historicalSeats};
}));
export const documents = [
  "Qualifying examination marksheet (or provisional marksheet)",
  "Transfer certificate",
  "Community certificate, where applicable",
  "Supporting certificate for any applicable special quota (disability, sports, NCC or ex-servicemen)",
  "Eligibility certificate for qualifications from other boards, states or universities, where required",
];
export const notices = [
  {date:"22 April 2026",iso:"2026-04-22",title:"Admissions opened for 2026–27",text:"The college announced this opening date for the 2026–27 session. The published application deadlines have since passed.",href:"/admissions",type:"Admissions"},
  {date:"24 March 2026",iso:"2026-03-24",title:"Job fair announced",text:"The official college site announced a job fair for 24 March 2026. This date has passed.",href:"/placements",type:"Career development"},
  {date:"2025",iso:"2025",title:"Job Fair 2025 gallery",text:"Explore a photograph from the college's 2025 job fair.",href:"/campus#gallery",type:"Campus events"},
  {date:"2023",iso:"2023",title:"Annual Day 2023",text:"A photograph of the college's Annual Day celebration is available in the campus gallery.",href:"/campus#gallery",type:"Campus events"},
];
export const placementRows = [
  {year:"2020–21",graduated:772,placed:186,median:210000,higher:284},
  {year:"2021–22",graduated:712,placed:202,median:204000,higher:290},
  {year:"2022–23",graduated:478,placed:165,median:216000,higher:135},
];
export const recruiters = ["Fission (Thanjavur)","Baruch Business Solutions (Thanjavur)","Bharti (Thanjavur)","Exela Technologies (Salem)","Layam Company (Chennai)","SPA Motors (Kallakurichi)"];
