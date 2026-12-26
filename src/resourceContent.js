import { official } from "./collegeContent.js";

const college = "https://avasctnj.edu.in";
const link = (label, href, note = "") => ({ label, href, note });
const page = (label, slug, note) => link(label, college + "/" + slug, note);

export const resourceGroups = [
  {
    id: "governance", title: "Governance and administration",
    description: "College management and institutional background.",
    links: [
      link("College Management", "/about#management"),
      link("History, vision and college profile", "/about"),
      page("Management Board", "management-board"),
      page("Administrative Body", "administrative-body"),
      link("Bishop of Tanjore", "/management/bishop"),
      link("Secretary and Correspondent", "/management/secretary"),
      link("Principal", "/management/principal"),
      link("Administrator", "/management/administrator"),
      link("College chronology", "/about#history"),
    ],
  },
  {
    id: "academic-resources", title: "Academics and digital learning",
    description: "Courses, departments, curriculum and learning platforms.",
    links: [
      link("Degree programmes", "/programmes"),
      link("Faculty directory", "/staff#departments"),
      link("Official department pages", "/staff#departments"),
      link("Bharathidasan University", "https://bdu.ac.in/"),
      link("University curriculum and syllabi", "/student-services#syllabus"),
      link("Learning management system (LMS)", official.lms),
      link("Library and e-resources", "/campus#facilities"),
      link("Student ERP", official.studentERP, "Sign-in required"),
      link("Faculty ERP", "https://app.avasctnj.edu.in/web/college/login", "Sign-in required"),
      link("SWAYAM online courses", "https://swayam.gov.in/"),
      link("ICT Academy member portal", "https://member.ictacademy.in/login.aspx", "Sign-in required"),
      link("Examination forms and downloads", official.downloads),
    ],
  },
  {
    id: "admissions-resources", title: "Admissions and careers",
    description: "Application guidance, financial aid and career preparation.",
    links: [
      link("Admission information", "/admissions"),
      link("Application status and enquiry", official.application),
      link("Scholarships", official.scholarships),
      link("Placement Cell", official.placement),
      link("Research programmes", "/research"),
    ],
  },
  {
    id: "campus-activities", title: "Campus life and activities",
    description: "Facilities, student organisations and service opportunities.",
    links: [
      link("Campus facilities", official.facilities),
      link("Hostel accommodation", official.hostel),
      link("Media studio", "/campus#facilities"),
      link("Sports", "/campus#activities"),
      page("National Service Scheme (NSS)", "nss"),
      page("National Cadet Corps (NCC)", "ncc"),
      page("Youth Red Cross (YRC)", "yrc"),
      page("Cyber Crime Club", "ccc"),
      page("Gender Champion Club", "gender-champion-club"),
      page("Unnat Bharat Abhiyan (UBA)", "uba"),
      link("More clubs and activities", "/campus#activities", "Red Ribbon, AICUF, Nature & Yoga, Skill Development and V-Care"),
      link("Photo gallery", "/campus#gallery"),
    ],
  },
  {
    id: "student-support", title: "Student support and safety",
    description: "Support committees, grievance redressal and student wellbeing.",
    links: [
      link("Student Support Committee", official.support),
      link("Grievance Redressal Committee", official.grievance),
      page("SC / ST Committee", "sc-st-committee"),
      page("BC / OBC Committee", "bc-obc-committee"),
      page("Anti-Ragging Committee", "anti-ragging-committee"),
      page("Anti-Drug Committee", "anti-drug-committee"),
      page("Anti-Sexual Harassment Cell", "anti-sexual-harassment-cell"),
      page("Internal Complaints Committee (ICC)", "internal-complaints-committee"),
    ],
  },
  {
    id: "quality-assurance", title: "Quality assurance and disclosures",
    description: "Accreditation, institutional reporting and public information.",
    links: [
      link("Internal Quality Assurance Cell (IQAC)", "/quality#iqac", "Members, meeting records and feedback"),
      page("NAAC institutional undertaking (IIQA)", "undertaking"),
      page("NAAC Self Study Report (SSR)", "uploads/docs/ssr-document-avasc.pdf", "PDF"),
      page("Student Satisfaction Survey (SSS)", "uploads/docs/sss_14-05-2020.pdf", "PDF"),
      page("All India Survey on Higher Education (AISHE 2021)", "uploads/docs/aishe/aishe_c-35829_2021.pdf", "PDF"),
      page("NIRF 2024", "uploads/docs/avasc_nirf-2024.pdf", "PDF"),
      page("NIRF 2023", "uploads/docs/avasc_nirf-2023.pdf", "PDF"),
      page("NIRF 2022", "uploads/docs/avasc_nirf-2022.pdf", "PDF"),
      page("Right to Information (RTI)", "rti"),
    ],
  },
  {
    id: "news-community", title: "News, alumni and contact",
    description: "Keep in touch with the college and campus community.",
    links: [
      link("College announcements and e-circulars", official.home),
      link("Alumni Association", official.alumni),
      link("Alumni registration", official.alumniRegistration),
      link("Contact and enquiry", official.contact),
    ],
  },
];
