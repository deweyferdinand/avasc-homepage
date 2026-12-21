export const official = {
  home: "https://avasctnj.edu.in/home",
  programmes: "https://avasctnj.edu.in/programmes-offered",
  application: "https://applicationcentre.in/web/admission/application?key=f98a562b-92cf-4af7-945f-30037a7fe6a2",
  studentERP: "https://app.avasctnj.edu.in/web/college/student_login",
  lms: "https://avasctnj.edu.in/lms/course/index.php",
  downloads: "https://avasctnj.edu.in/downloads",
  facilities: "https://avasctnj.edu.in/facilities",
  hostel: "https://avasctnj.edu.in/hostel",
  scholarships: "https://avasctnj.edu.in/scholarship",
  support: "https://avasctnj.edu.in/students-support-committee",
  grievance: "https://avasctnj.edu.in/grievance-redressal-committee",
  placement: "https://avasctnj.edu.in/placement-cell",
  alumni: "https://avasctnj.edu.in/alumni",
  alumniRegistration: "https://avasctnj.edu.in/alumni/reg",
  contact: "https://avasctnj.edu.in/contacts",
};

export const programmeCategories = [
  {
    title: "Undergraduate programmes",
    duration: "3 years",
    courses: ["B.A. Tamil", "B.A. English", "B.B.A.", "B.Com.", "B.Com. (Bank Management)", "B.Com. (Computer Applications)", "B.C.A.", "B.Sc. Computer Science", "B.Sc. Data Science", "B.Sc. Information Technology", "B.Sc. Mathematics", "B.Sc. Physics", "B.Sc. Chemistry", "B.Sc. Botany", "B.Sc. Zoology", "B.Sc. Visual Communication"],
  },
  {
    title: "Postgraduate programmes",
    duration: "2 years",
    courses: ["M.A. English", "M.Com.", "M.Com. (Computer Application)", "M.B.A.", "M.Sc. Mathematics", "M.Sc. Computer Science", "M.Sc. Physics", "M.Sc. Chemistry", "M.Sc. Zoology"],
  },
  {
    title: "Doctoral programmes",
    duration: "Full-time or part-time",
    courses: ["Ph.D. English", "Ph.D. Commerce", "Ph.D. Mathematics", "Ph.D. Computer Science"],
  },
];

export const serviceGroups = [
  { icon: "monitor", title: "Digital learning", links: [
    ["Student ERP login", official.studentERP],
    ["Learning management system", official.lms],
  ] },
  { icon: "document", title: "Academic resources", links: [
    ["Examination forms and downloads", official.downloads],
    ["Scholarships and application guidance", official.scholarships],
  ] },
  { icon: "shield", title: "Student wellbeing", links: [
    ["Student Support Committee", official.support],
    ["Grievance redressal", official.grievance],
  ] },
];
