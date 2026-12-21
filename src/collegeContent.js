export const official = {
  home: "/news",
  programmes: "/programmes",
  application: "/admissions#apply",
  studentERP: "https://app.avasctnj.edu.in/web/college/student_login",
  lms: "https://avasctnj.edu.in/lms/course/index.php",
  downloads: "/student-services#examinations",
  facilities: "/campus#facilities",
  hostel: "/hostel",
  scholarships: "/student-services#scholarships",
  support: "/student-services#student-support",
  grievance: "/student-services#student-support",
  placement: "/placements",
  alumni: "/alumni",
  alumniRegistration: "https://avasctnj.edu.in/alumni/reg",
  contact: "/contact",
};

export const programmeCategories = [
  {
    title: "Undergraduate",
    duration: "3 years",
    courses: ["B.A. Tamil", "B.A. English", "B.B.A.", "B.Com.", "B.Com. (Bank Management)", "B.Com. (Computer Applications)", "B.C.A.", "B.Sc. Computer Science", "B.Sc. Data Science", "B.Sc. Information Technology", "B.Sc. Mathematics", "B.Sc. Physics", "B.Sc. Chemistry", "B.Sc. Botany", "B.Sc. Zoology", "B.Sc. Visual Communication"],
  },
  {
    title: "Postgraduate",
    duration: "2 years",
    courses: ["M.A. English", "M.Com.", "M.Com. (Computer Application)", "M.B.A.", "M.Sc. Mathematics", "M.Sc. Computer Science", "M.Sc. Physics", "M.Sc. Chemistry", "M.Sc. Zoology"],
  },
  {
    title: "Doctoral research",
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

