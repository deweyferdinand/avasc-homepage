import { programmeCategories } from "./collegeContent.js";
import { admission, documents, notices, placementRows, programmes, programmeHref, recruiters, sources } from "./admissionsData.js";
import { searchSite } from "./search.js";
import { useState } from "react";

export const sitePages = {
  "/programmes": ["Programmes", "Explore undergraduate, postgraduate and research programmes at AVASC."],
  "/admissions": ["Admissions", "Entry requirements, published fees and application guidance."],
  "/campus": ["Campus life", "Learning spaces, student activities and photographs from campus."],
  "/hostel": ["Hostel accommodation", "Separate residential facilities for students."],
  "/placements": ["Careers and placements", "Training, recruitment support and reported graduate outcomes."],
  "/research": ["Research", "Doctoral programmes and research admission guidance."],
  "/news": ["News and notices", "Dated college announcements and activity records."],
  "/student-services": ["Student services", "Academic support, examinations, scholarships and official portals."],
  "/quality": ["IQAC and NAAC", "Quality assurance and institutional disclosures."],
  "/contact": ["Contact AVASC", "Get in touch with the college office and admissions team."],
  "/alumni": ["Alumni", "Stay connected with the AVASC community."],
};

const money = value => "₹" + value.toLocaleString("en-IN");
const XLink = ({href, children}) => <a className="external-link" href={href}>{children}<span aria-hidden="true"> ↗</span><span className="sr-only"> (external website)</span></a>;
export const enquiryHref = slug => slug ? "/admissions?programme="+encodeURIComponent(slug)+"#enquiry" : "/admissions#enquiry";
const Enquire = ({label="Enquire about admissions",programme}) => <a className="button button-primary" href={enquiryHref(programme)}>{label} <span aria-hidden="true">→</span></a>;
const Internal = ({href,children}) => <a className="detail-link" href={href}>{children}<span aria-hidden="true"> →</span></a>;

function PageFrame({title,lead,trail,actions,sections,children}) {
 return <main id="main" tabIndex={-1} className="detail-page">
   <section className="college-intro detail-intro"><div className="container">
     <nav className="college-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>{trail && <><a href={trail.href}>{trail.label}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav>
     <h1 className="hero-title">{title}</h1>{lead && <p className="college-lead">{lead}</p>}
     {actions && <div className="detail-intro-actions">{actions}</div>}
   </div></section>
   <div className="container detail-body">{sections && <nav className="detail-jump-nav" aria-label="On this page">{sections.map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</nav>}{children}</div>
 </main>;
}
const Section = ({id,title,children}) => <section id={id} tabIndex={-1} className="detail-section"><h2 className="section-title">{title}</h2>{children}</section>;
const List = ({items}) => <ul className="detail-list">{items.map(item=><li key={item}>{item}</li>)}</ul>;
const Source = ({href,children}) => <p className="detail-source">Source: <XLink href={href}>{children}</XLink></p>;

function FeeInfo({kind}) {
 return <><dl className="detail-facts">
   {kind !== "pg" && kind !== "phd" && <div><dt>UG admission fee (2026–27 published)</dt><dd>₹2,000</dd></div>}
   {kind !== "phd" && <div><dt>Miscellaneous fee</dt><dd>₹1,000 per semester {kind==="ug" ? "(semesters II–VI)" : kind==="pg" ? "(semesters II–IV)" : "(UG II–VI; PG II–IV)"}</dd></div>}
   {kind !== "pg" && kind !== "phd" && <div><dt>Published alumni concession</dt><dd>₹2,000; applicability to be confirmed</dd></div>}
   <div><dt>Programme tuition and other charges</dt><dd>Complete fee schedule not published in the verified source</dd></div>
 </dl><p>These are published components for the 2026–27 session, not the total fee or a payment request. Request the current fee statement before paying.</p><Source href={sources.college}>AVASC admission notice and fee information</Source></>;
}
function EnquiryForm() {
 const initial=new URLSearchParams(window.location.search).get("programme")||"";
 const [programme,setProgramme]=useState(programmes.some(p=>p.slug===initial)?initial:"");
 const [topic,setTopic]=useState("Next intake and application");
 const [message,setMessage]=useState("");
 const [opened,setOpened]=useState(false);
 const selected=programmes.find(p=>p.slug===programme);
 const draft=["Programme: "+(selected?.title||"Not decided"),"Topic: "+topic,"",message].join("\n");
 const mail="mailto:"+admission.email+"?subject="+encodeURIComponent("AVASC admission enquiry: "+(selected?.title||topic))+"&body="+encodeURIComponent(draft);
 return <form className="enquiry-form" aria-describedby="enquiry-help" onSubmit={event=>{event.preventDefault();setOpened(true);window.location.href=mail;}}>
   <p id="enquiry-help">Prepare an email to the college office. Your email app opens with your message ready to send; this website does not submit or store your enquiry.</p>
   <label>Programme<select value={programme} onChange={event=>setProgramme(event.target.value)}><option value="">Not decided</option>{programmes.map(p=><option key={p.slug} value={p.slug}>{p.title}</option>)}</select></label>
   <label>What would you like to know?<select value={topic} onChange={event=>setTopic(event.target.value)}>{["Next intake and application","Programme eligibility","Fees and seats","Hostel accommodation","Required documents","Other enquiry"].map(v=><option key={v}>{v}</option>)}</select></label>
   <label>Message<textarea required rows={4} maxLength={1000} value={message} onChange={event=>setMessage(event.target.value)} placeholder="Tell us what you would like to know."/></label>
   <div className="enquiry-actions"><button className="button button-primary" type="submit">Open email draft</button><a href={admission.phoneHref} className="detail-phone">Call {admission.phone}</a></div>
   {opened&&<p role="status">Your email app should open. If it does not, email the office directly or call.</p>}
   <p>Direct email: <a className="external-link" href={admission.mailHref}>{admission.email}</a></p>
 </form>;
}
function AdmissionsPage() {
 return <PageFrame title="Admissions" lead="Plan your application with published dates, entry requirements and the documents you need." sections={[["apply","Application status"],["eligibility","Eligibility"],["fees","Fees"],["documents","Documents"],["seats","Seats"],["enquiry","Enquiry"]]}>
   <div className="detail-layout"><div>
   <Section id="apply" title="Application status">
     <div className="status-panel"><span className="status-pill">Published deadlines passed</span><h3>Admission year {admission.year}</h3><p>Admissions opened on <strong>{admission.opened}</strong>. The applicant-facing deadlines reported for the previous intake were 30 September and 1 October 2026 (as reported in the application portal review). Those dates have passed. The current intake status must be confirmed with the college.</p><p>{admission.next}</p><Enquire/><a className="detail-phone" href={admission.phoneHref}>Call {admission.phone}</a></div>
   </Section>
   <Section id="eligibility" title="Eligibility by programme"><p>Undergraduate applicants need Higher Secondary (Class 12) or an accepted equivalent. Particular subjects are required for some courses. Postgraduate applicants must hold a qualifying degree. Doctoral candidates follow Bharathidasan University's research regulations.</p><Internal href="/programmes">Find entry requirements for all 29 programmes</Internal><Source href={sources.eligibility}>Tamil Nadu 2026–27 admission guidelines</Source></Section>
   <Section id="fees" title="Published fees"><FeeInfo/></Section>
   <Section id="documents" title="Documents to prepare"><p>The 2026–27 state guidelines for Arts and Science colleges specify the following documents for online admission, as applicable.</p><List items={documents}/><p>Keep originals available for verification. The new intake may have additional requirements.</p><Source href={sources.eligibility}>2026–27 admission guidelines, document checklist</Source></Section>
   <Section id="seats" title="Seats and availability"><p>Current course-level vacancies have not been released in the verified college materials. The college's NIRF 2024 submission reports historical sanctioned intake of 976 UG and 215 PG seats for 2022–23. These are not current vacancies.</p><Source href={sources.nirf}>NIRF 2024 institutional submission</Source><Enquire label="Ask about available seats"/></Section>
   <Section id="enquiry" title="Admission enquiry"><EnquiryForm/></Section>
   </div><aside className="detail-aside"><h2>Plan your admission</h2><a href="#apply">Application status</a><a href="#eligibility">Eligibility</a><a href="#fees">Fees</a><a href="#documents">Documents</a><a href="#seats">Seats</a><a href="#enquiry">Admission enquiry</a><a href="/hostel">Hostel accommodation</a><a href="/student-services#scholarships">Scholarships</a></aside></div>
 </PageFrame>;
}
function ProgrammeDirectory() {
 const [query,setQuery]=useState("");
 const [level,setLevel]=useState("");
 const candidates=programmes.filter(p=>!level||p.kind===level);
 const matches=query.trim()?searchSite(candidates.map(p=>({title:p.title,href:p.href,detail:p.level,programme:p})),query).map(x=>x.programme):candidates;
 return <PageFrame title="Find your programme" lead="29 degrees: 16 undergraduate, nine postgraduate and four research programmes." actions={<><Internal href="/staff#departments">Departments and faculty</Internal><Internal href="/research">Research programmes</Internal></>}>
   <form className="programme-filter" role="search" onSubmit={e=>e.preventDefault()}><label>Search programmes<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. Data Science, MBA"/></label><label>Level<select value={level} onChange={e=>setLevel(e.target.value)}><option value="">All levels</option><option value="ug">Undergraduate</option><option value="pg">Postgraduate</option><option value="phd">Doctoral research</option></select></label><button type="button" onClick={()=>{setQuery("");setLevel("")}} disabled={!query&&!level}>Clear</button></form>
   <p role="status" className="detail-muted">{matches.length} {matches.length===1?"programme":"programmes"} found</p>
   {programmeCategories.map(c=>{const group=matches.filter(p=>p.level===c.title);return group.length>0&&<Section key={c.title} id={group[0].kind} title={c.title}><div className="programme-detail-grid">{group.map(p=><a className="programme-detail-card" href={p.href} key={p.slug}><strong>{p.title}</strong><span>{p.duration}</span><span className="text-link">View programme <span aria-hidden="true">→</span></span></a>)}</div></Section>})}
   {!matches.length&&<div className="status-panel"><h2>No programmes found</h2><p>Try a different title or select another level.</p></div>}
   <Source href={sources.programmeList}>AVASC official programme listing</Source>
 </PageFrame>;
}
function ProgrammePage({programme:p}) {
 return <PageFrame title={p.title} lead={p.level+" · "+p.duration} trail={{href:"/programmes",label:"Programmes"}} actions={<Enquire programme={p.slug} label={"Enquire about "+p.title}/>} sections={[["eligibility","Eligibility"],["subjects","Subjects"],["fees","Fees and seats"],["careers","Careers"]]}>
 <div className="detail-layout"><div>
   <Section id="eligibility" title="Entry requirements"><p>{p.eligibility}</p>
   {p.kind==="ug"?<p>Subject eligibility is drawn from the college's 2023 accreditation report where available; confirm the current intake rules and any changes before applying.</p>:<p>Eligibility is subject to the current university regulations and college admission procedure.</p>}
   <Source href={p.kind==="ug"?sources.selfStudy:p.kind==="pg"?sources.pgRules:sources.phdRules}>{p.kind==="ug"?"AVASC self-study report (2023)":p.kind==="pg"?"BDU postgraduate regulations (2026–27)":"BDU doctoral regulations (2024)"}</Source></Section>
   <Section id="subjects" title="Areas of study"><p>Indicative subject areas for this discipline, not a confirmed semester-wise timetable.</p><List items={p.topics}/><Internal href="/student-services#syllabus">Find the university curriculum and syllabus</Internal></Section>
   <Section id="fees" title="Fees and seats"><FeeInfo kind={p.kind}/><p>{p.historicalSeats?"Historical sanctioned strength recorded in the 2023 NAAC self-study report: "+p.historicalSeats+". This is not today's vacancy count.":"A current sanctioned seat count for this programme has not been verified."}</p><Internal href="/admissions#seats">Admission availability guidance</Internal></Section>
   <Section id="careers" title="Career pathways"><p>Possible pathways after relevant experience or further qualifications, not guaranteed placements.</p><List items={p.careers}/><Internal href="/placements">See reported graduate outcomes</Internal></Section>
 </div><aside className="detail-aside programme-aside"><span className="status-pill">Enquire for current intake</span><h2>Interested in {p.title}?</h2><p>Enquire about the next intake, documents, fees and availability.</p><Enquire programme={p.slug}/><a className="detail-phone" href={admission.phoneHref}>Call {admission.phone}</a><a href="/admissions#documents">Admission checklist</a><a href="/programmes">All programmes</a></aside></div>
 </PageFrame>;
}
export function CampusPhotos({compact=false}) {
 return <div className={"campus-photo-grid"+(compact?" compact-campus-photos":"")}>
 <figure className="campus-main-photo"><img src="/images/avasc-hostel.jpg" alt="AVASC hostel facilities" width="1080" height="720" loading="lazy"/><figcaption>Hostel accommodation</figcaption></figure>
 <div className="campus-event-photos"><figure><img src="/images/avasc-job-fair-students.jpg" alt="Students and attendees at an AVASC job fair" width="200" height="180" loading="lazy"/><figcaption>Job Fair 2025</figcaption></figure><figure><img src="/images/avasc-annual-day-2023.jpg" alt="AVASC Annual Day celebration" loading="lazy"/><figcaption>Annual Day 2023</figcaption></figure></div>
 </div>;
}
function CampusPage() {
 return <PageFrame title="Campus life" lead="Explore real college spaces, learning facilities, student activities and accommodation.">
   <Section id="gallery" title="Life at AVASC"><CampusPhotos/><p className="detail-source">Photographs from AVASC's official gallery and hostel page.</p><div className="campus-gallery-links"><a className="detail-link" href="/images/avasc-job-fair-2025.jpg">View Job Fair 2025 photograph</a><a className="detail-link" href="/images/avasc-media-studio.jpg">View media studio facilities poster</a></div></Section>
   <Section id="facilities" title="Learning facilities"><div className="detail-grid"><article><h3>Science and computing</h3><p>Dedicated laboratories support practical study in science, computers and language learning; the college has a Visual Communication studio.</p></article><article><h3>Library and connected campus</h3><p>Reference books, journals, e-resources, campus Wi-Fi, smart classrooms and seminar halls.</p></article><article><h3>Sports and activities</h3><p>Playgrounds and tracks, indoor and outdoor activities, music, NCC, NSS, Youth Red Cross and student clubs.</p></article><article><h3>Residential life</h3><p>St. Joseph's Boys Hostel and St. Agnes' Girls Hostel support students studying away from home.</p><Internal href="/hostel">Hostel details</Internal></article></div><Source href={sources.selfStudy}>Institutional self-study report (2023), infrastructure</Source></Section>
   <Section id="activities" title="Clubs and community service"><p>Students can take part in the National Service Scheme, National Cadet Corps, Youth Red Cross, Cyber Crime Club, Gender Champion Club, Unnat Bharat Abhiyan, Red Ribbon Club, Nature and Yoga, AICUF and V-Care activities.</p><Internal href="/resources#campus-activities">Explore activity resources</Internal></Section>
 </PageFrame>;
}
function HostelPage() {
 return <PageFrame title="Hostel accommodation" lead="Separate residential facilities for men and women.">
   <div className="detail-layout"><div><Section id="accommodation" title="Residential facilities"><figure className="detail-photo"><img src="/images/avasc-hostel.jpg" alt="Photograph from the official AVASC hostel page" loading="lazy"/><figcaption>AVASC hostel facilities</figcaption></figure><p>St. Joseph's Boys Hostel and St. Agnes' Girls Hostel provide separate accommodation. The hostel is supervised by the warden and residential staff, with a dining mess.</p></Section><Section id="admission" title="How to apply"><List items={["Visit the hostel to review the facilities.","Apply using the prescribed hostel form with parent or guardian consent.","Meet the hostel warden with a parent or guardian.","Confirm room availability, admission charges and mess fees before paying."]}/><p>Current hostel charges and available rooms have not been verified.</p><a className="button button-primary" href={admission.phoneHref}>Call the college office</a></Section><Section id="rules" title="Residential rules"><p>Students are expected to maintain discipline, keep rooms clean, follow hostel dining and visiting arrangements, and comply with safety rules. Confirm the current resident handbook with the warden.</p><Source href="https://avasctnj.edu.in/hostel">Official hostel policies</Source></Section></div><aside className="detail-aside"><h2>Hostel enquiries</h2><a href={admission.phoneHref}>{admission.phone}</a><a href="/admissions">College admissions</a><a href="/campus">Campus facilities</a></aside></div>
 </PageFrame>;
}
export function PlacementEvidence({compact=false}) {
 const row=placementRows[2];
 return <div className={"placement-evidence"+(compact?" compact-evidence":"")}><p className="evidence-year">2022-23 UG graduate outcomes · NIRF 2024 submission</p><div className="placement-metrics"><div><strong>{row.placed}</strong><span>graduates placed (of {row.graduated})</span></div><div><strong>{money(row.median)}</strong><span>median reported annual salary</span></div><div><strong>{row.higher}</strong><span>selected for higher studies</span></div></div></div>;
}
function PlacementsPage() {
 return <PageFrame title="Careers and placements" lead="Career preparation, recruitment support and historical graduate outcomes.">
   <Section id="outcomes" title="Reported outcomes"><PlacementEvidence/><p id="placement-table-title" className="table-title">UG three-year programmes, NIRF 2024 institutional submission</p><p id="placement-table-hint" className="table-scroll-hint">On smaller screens, scroll the table horizontally to see all columns.</p><div className="detail-table-wrap" tabIndex={0} role="region" aria-labelledby="placement-table-title" aria-describedby="placement-table-hint"><table><caption className="sr-only">UG three-year programmes, NIRF 2024 institutional submission</caption><thead><tr><th scope="col">Academic year</th><th scope="col">Graduated</th><th scope="col">Placed</th><th scope="col">Median annual salary</th><th scope="col">Higher studies</th></tr></thead><tbody>{placementRows.map(r=><tr key={r.year}><th scope="row">{r.year}</th><td>{r.graduated}</td><td>{r.placed}</td><td>{money(r.median)}</td><td>{r.higher}</td></tr>)}</tbody></table></div><Source href={sources.nirf}>NIRF 2024 submitted data, 2020-21 through 2022-23</Source><p>These historical figures are for undergraduates, not current promises or all-programme placement totals.</p></Section>
   <Section id="recruiters" title="Recruiters in the 2020–21 activity report"><List items={recruiters}/><p>The official report names these organisations. Individual roles and recent recruitment numbers were not published in the material verified; no job offers or relationships are guaranteed.</p><Source href={sources.placements}>College Placement Cell activity report (2020–21)</Source></Section>
   <Section id="training" title="Career support"><p>The college's Training and Placement Cell provides career counselling, skills preparation, competitive examination guidance, internships and recruitment coordination.</p><a href="mailto:office@avasctnj.edu.in?subject=Placement%20enquiry" className="button button-primary">Contact the placement team</a></Section>
 </PageFrame>;
}
function ResearchPage() {
 return <PageFrame title="Research" lead="Doctoral programmes at AVASC in four disciplines.">
 <Section id="programmes" title="Research programmes"><div className="programme-detail-grid">{programmes.filter(p=>p.kind==="phd").map(p=><a className="programme-detail-card" key={p.slug} href={p.href}><strong>{p.title}</strong><span>{p.duration}</span><span>View research programme →</span></a>)}</div></Section><Section id="eligibility" title="Research admission"><p>Research applicants must meet the university's postgraduate qualification and research admission requirements. Eligible categories may receive applicable relaxations; supervisor availability and the current university intake must be verified.</p><Source href={sources.phdRules}>BDU Ph.D. regulations</Source><Enquire label="Enquire about doctoral admission"/></Section></PageFrame>;
}
export function NoticeCards({limit=4}) {
 return <div className="dated-notices">{notices.slice(0,limit).map(notice=><article key={notice.date+notice.title}><div className="notice-meta"><time dateTime={notice.iso}>{notice.date}</time><span>{notice.type}</span></div><h3><a href={notice.href}>{notice.title} <span aria-hidden="true">→</span></a></h3><p>{notice.text}</p></article>)}</div>;
}
function NewsPage() {
 return <PageFrame title="News and notices" lead="College announcements and past activity records, with their published dates."><Section id="current" title="Current notices"><p>No new notice has been verified for the next intake. For the latest deadlines, contact the college office.</p><Internal href="/admissions#apply">Check admission status</Internal></Section><Section id="notices" title="Notice archive"><NoticeCards/><Source href={sources.college}>AVASC official notices and college gallery</Source></Section><Section id="support" title="Student information"><p>For scholarship notifications, examination forms and student support, use our student services directory.</p><Internal href="/student-services">Student services</Internal></Section></PageFrame>;
}
function ServicesPage() {
 return <PageFrame title="Student services" lead="Academic information, digital services, financial aid and wellbeing support from one place." sections={[["examinations","Results"],["forms","Exam forms"],["syllabus","Syllabus"],["scholarships","Scholarships"],["digital","ERP and LMS"],["student-support","Support"]]}><div className="detail-layout"><div>
 <Section id="examinations" title="Examinations and results"><p>Access official examination resources and the student portal for individual results, marks and academic records.</p><List items={["Keep your registration number and student credentials available.","Use the official university or ERP services for results and examination notices."]}/><p><XLink href="https://app.avasctnj.edu.in/web/college/student_login">Student ERP sign-in</XLink></p><p><XLink href="https://www.bdu.ac.in/examinations/results/">Bharathidasan University semester examination results</XLink></p><h3 id="forms">Examination forms</h3><p>Published college downloads. Verify the correct form, fee and deadline with the examination office before submitting.</p><ul className="document-links">{[["Condonation form","condonation_from.pdf"],["Retotalling","retotalling.pdf"],["Revaluation","revaluation.pdf"],["Transparency / photocopies","transparency.pdf"],["UG semester examination application","ug-semester-exam_application.pdf"]].map(([label,file])=><li key={file}><XLink href={"https://avasctnj.edu.in/uploads/docs/"+file}>{label} (PDF)</XLink></li>)}</ul></Section>
 <Section id="syllabus" title="Syllabus and curriculum"><p>AVASC is affiliated to Bharathidasan University. The university publishes separate syllabi for undergraduate and postgraduate programmes by admission year. Use your batch's regulation rather than mixing years.</p><p><XLink href={sources.syllabi}>University syllabus directory (external)</XLink></p><Internal href="/programmes">Find your programme</Internal></Section>
 <Section id="scholarships" title="Scholarships"><p>AVASC lists management and non-government scholarships, post-matric and community-based schemes, and Pudhumai Penn and Tamil Pudhalvan. Current scheme deadlines and eligibility should be confirmed with the scholarship office.</p><h3>Prepare for a scholarship application</h3><List items={["Current income and community evidence where required","Identity, ration and student bank records if required by the scheme","Academic marksheets, fee receipts and attendance certificate"]}/><p><XLink href="https://avasctnj.edu.in/scholarship">Official scholarship forms and detailed scheme notices</XLink></p><a className="button button-primary" href="mailto:office@avasctnj.edu.in?subject=Scholarship%20enquiry">Ask the scholarship office</a></Section>
 <Section id="digital" title="Digital learning and ERP"><p>These are secure external systems provided by the college or its partners. Sign in directly with your authorised credentials.</p><p><XLink href="https://app.avasctnj.edu.in/web/college/student_login">Student ERP</XLink></p><p><XLink href="https://app.avasctnj.edu.in/web/college/login">Faculty ERP</XLink></p><p><XLink href="https://avasctnj.edu.in/lms/course/index.php">Learning management system</XLink></p><p><XLink href="https://swayam.gov.in/">SWAYAM courses</XLink></p></Section>
 <Section id="student-support" title="Student support and safety"><p>Students can seek guidance through the Student Support Committee, Grievance Redressal Committee, Anti-Ragging Committee, Anti-Drug Committee, Anti-Sexual Harassment Cell, Internal Complaints Committee and SC/ST and BC/OBC support committees.</p><p>Contact the college office for the current responsible committee and procedure. For immediate danger, use relevant local emergency services.</p><Internal href="/resources#student-support">Committee links and official details</Internal></Section>
 </div><aside className="detail-aside"><h2>Services</h2><a href="#examinations">Examinations and results</a><a href="#syllabus">Syllabus</a><a href="#scholarships">Scholarships</a><a href="#digital">Digital learning</a><a href="#student-support">Support and safety</a></aside></div></PageFrame>;
}
function QualityPage() {
 return <PageFrame title="IQAC and NAAC" lead="Institutional quality assurance, accreditation and public reports.">
 <Section id="naac" title="Accreditation"><dl className="detail-facts"><div><dt>NAAC</dt><dd>A+ grade, first cycle</dd></div><div><dt>Reported CGPA</dt><dd>3.45</dd></div><div><dt>UGC recognition</dt><dd>2(f) and 12(B), 15 February 2018</dd></div></dl><Source href="https://avasctnj.edu.in/college-profile">Official college profile</Source></Section>
 <Section id="iqac" title="Internal Quality Assurance Cell (IQAC)"><p>The college established its IQAC in 2016 to coordinate and improve institutional quality. Its work involves academic and administrative participants, staff, students, alumni and community representatives.</p><p><XLink href="https://avasctnj.edu.in/iqac">Official IQAC records, members and feedback</XLink></p></Section>
 <Section id="disclosures" title="Reports and disclosures"><ul className="document-links"><li><XLink href={sources.selfStudy}>NAAC Self Study Report (2023 PDF)</XLink></li><li><XLink href={sources.nirf}>NIRF 2024 institutional data (PDF)</XLink></li><li><XLink href="https://avasctnj.edu.in/uploads/docs/avasc_nirf-2022.pdf">NIRF 2022 (PDF)</XLink></li><li><XLink href="https://avasctnj.edu.in/uploads/docs/RTI_AVASC.pdf">RTI statutory declaration (2023 PDF)</XLink></li></ul><Internal href="/resources#quality-assurance">All institutional disclosures</Internal></Section></PageFrame>;
}
function ContactPage() {
 return <PageFrame title="Contact AVASC" lead="Annai Vailankanni Arts and Science College, Thanjavur."><Section id="office" title="College office"><div className="detail-grid"><article><h3>Visit campus</h3><p>Bishop Sundaram Campus, Pudukkottai Road, Thanjavur, Tamil Nadu 613007, India.</p><a className="external-link" href="https://www.google.com/maps/search/?api=1&query=Annai+Vailankanni+Arts+and+Science+College+Thanjavur">Get directions ↗</a></article><article><h3>Call</h3>{["230434","231434","233434","234434"].map(n=><p key={n}><a className="detail-link" href={"tel:+914362"+n}>04362-{n}</a></p>)}</article><article><h3>Email</h3><p><a className="detail-link" href="mailto:info@avasctnj.edu.in">info@avasctnj.edu.in</a></p><p><a className="detail-link" href="mailto:office@avasctnj.edu.in">office@avasctnj.edu.in</a></p></article><article><h3>Admissions enquiries</h3><p>Ask about the next intake, eligibility, fee statement or available hostel accommodation.</p><Enquire/></article></div></Section></PageFrame>;
}
function AlumniPage() {
 return <PageFrame title="Alumni" lead="Stay connected with AVASC and its academic community."><Section id="association" title="Alumni Association"><p>The college's Alumni Association connects graduates with the institution and supports academic and community initiatives.</p><p><XLink href="https://avasctnj.edu.in/alumni/reg">Official alumni registration (external)</XLink></p><a className="button button-primary" href="mailto:office@avasctnj.edu.in?subject=Alumni%20enquiry">Enquire about alumni activities</a></Section></PageFrame>;
}
export default function DetailPage({path}) {
 const current = path.replace(/\/$/,"")||"/";
 if(current.startsWith("/programmes/")){
   const p=programmes.find(p=>p.href===current);
   return p?<ProgrammePage programme={p}/>:<PageFrame title="Programme not found" lead="Browse the current programme directory to find an available course."><Internal href="/programmes">All programmes</Internal></PageFrame>;
 }
 const pages={"/programmes":ProgrammeDirectory,"/admissions":AdmissionsPage,"/campus":CampusPage,"/hostel":HostelPage,"/placements":PlacementsPage,"/research":ResearchPage,"/news":NewsPage,"/student-services":ServicesPage,"/quality":QualityPage,"/contact":ContactPage,"/alumni":AlumniPage};
 const Component=pages[current];
 return Component?<Component/>:<PageFrame title="Page not found"><Internal href="/">Return to homepage</Internal><Internal href="/resources">College resources</Internal></PageFrame>;
}
