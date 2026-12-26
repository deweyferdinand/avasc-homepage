export const management = [
  {
    role: "Bishop", designation: "Bishop of Tanjore", office: "Chairman", name: "Most. Rev. Dr. T. Sagayaraj",
    qualifications: "D.D., Ph.D.",
    profile: "Bishop Sagayaraj Thamburaj was appointed Bishop of the Diocese of Tanjore in July 2024. He studied philosophy and theology at Sacred Heart Seminary, Poonamallee, and earned a doctorate in philosophy at the University of Madras. He has served in pastoral ministry and seminary education, and leads the college's management as Chairman.",
    profileSources: [["Diocese of Thanjavur bishop profile", "https://tanjorediocese.org/front/bishop-profile"], ["AVASC Board of Management", "https://avasctnj.edu.in/management-board"]],
    message: "The college's Catholic educational mission brings academic learning together with ethical responsibility, personal development and a commitment to serving others.",
  },
  {
    role: "Secretary", designation: "Secretary and Correspondent", name: "Rev. Dr. A. John Zacharias",
    portrait: "/staff/secretary-portrait.jpg", officePhoto: "/staff/secretary-office.jpg",
    qualifications: "M.A., M.Phil., S.T.D.",
    profile: "Rev. Dr. A. John Zacharias serves as Secretary and Correspondent of Annai Vailankanni Arts and Science College. The college's published administrative body identifies him as its convener.",
    profileSources: [["Official Correspondent's Desk", "https://avasctnj.edu.in/correspondent"], ["AVASC Administrative Body", "https://avasctnj.edu.in/administrative-body"]],
    message: "AVASC's educational vision places the quality of learning and the ethical development of students at the centre of college life, preparing them to contribute to their communities and careers.",
  },
  {
    role: "Principal", name: "Dr A John Peter",
    portrait: "/staff/principal-portrait.jpg", officePhoto: "/staff/principal-office.jpg",
    qualifications: "M.A., M.A., M.A., M.Phil., M.Ed., Ph.D.",
    profile: "Dr A John Peter is an academic from the Tamil department. His published profile identifies toponymy, the study of place names, as his specialization, with research interests in Sangam literature and Tamil history. He has taught at government arts colleges in Tiruvarur and Kudavasal and guided doctoral research.",
    profileSources: [["Official Principal's Desk", "https://avasctnj.edu.in/principal"]],
    personalMessage: true,
    message: "The Principal's published desk message encourages students to put in consistent effort, work hard and develop the discipline that supports future achievement.",
  },
  {
    role: "Administrator", name: "Rev Fr Arone M",
    qualifications: "M.Sc., M.Phil., B.Ed.",
    profile: "Rev. Fr. M. Arone serves as Administrator of AVASC and is listed as a member of the college's administrative body. His qualifications are published on the official Administrator's Desk.",
    profileSources: [["Official Administrator's Desk", "https://avasctnj.edu.in/administrator"], ["AVASC Administrative Body", "https://avasctnj.edu.in/administrative-body"]],
    message: "The college's published vision encourages students to develop their physical, intellectual, emotional, social, ethical and spiritual capabilities as part of a well-rounded education.",
  },
];

export const officials = [
  {
    role: "Vice Principal & Dean of Science",
    slug: "vice-principal-dean-of-science",
    group: "officials",
    portrait: "/staff/vice-principal-dean-of-science.jpg",
    name: "Dr. P. Caroline Mary",
    qualifications: "M.Sc., M.Phil., B.Ed., Ph.D.",
    profile: "Dr. P. Caroline Mary serves as Vice Principal and Dean of Science and is listed in the Department of Mathematics faculty directory.",
    profileSources: [["Department of Mathematics faculty", "/staff?department=Mathematics#departments"]],
    message: null,
  },
  {
    role: "Dean of Arts",
    slug: "dean-of-arts",
    group: "officials",
    portrait: "/staff/dean-of-arts.jpg",
    name: "Dr. N. Rajesh",
    qualifications: "M.Com., M.B.A., M.Phil., Ph.D.",
    profile: "Dr. N. Rajesh serves as Dean of Arts and is listed in the Department of Commerce Computer Application faculty directory.",
    profileSources: [["Department of Commerce Computer Application faculty", "/staff?department=Commerce%20Computer%20Application#departments"]],
    message: null,
  },
  {
    role: "Dean of Infrastructure",
    slug: "dean-of-infrastructure-robert",
    group: "officials",
    portrait: "/staff/dean-of-infrastructure-robert.jpg",
    name: "Dr. K. Robert",
    qualifications: "M.Com., M.Phil., B.Ed., Ph.D.",
    profile: "Dr. K. Robert serves as Dean of Infrastructure and is listed in the Department of Commerce faculty directory.",
    profileSources: [["Department of Commerce faculty", "/staff?department=Commerce#departments"]],
    message: null,
  },
  {
    role: "Dean of Infrastructure",
    slug: "dean-of-infrastructure-lucas",
    group: "officials",
    portrait: "/staff/dean-of-infrastructure-lucas.jpg",
    name: "Mr. S. Lucas",
    qualifications: "M.Sc., M.Phil.",
    profile: "Mr. S. Lucas serves as Dean of Infrastructure and is listed in the Department of Physics faculty directory.",
    profileSources: [["Department of Physics faculty", "/staff?department=Physics#departments"]],
    message: null,
  },
];

export const collegeProfiles = [...management, ...officials];
export const profileName = person => person.name || person.designation || person.role;
export const profileGroup = person => person.group === "officials" ? "Officials" : "College Management";
export const profileGroupAnchor = person => person.group === "officials" ? "officials" : "management";
export const managementPortrait = person => person.portrait === null ? null : person.portrait || `/staff/${person.role.toLowerCase()}.jpg`;

export const founder = {
  name: "Most Rev. Dr. M. Devadass Ambrose",
  designation: "Bishop of Thanjavur at the time of founding",
  photo: "/staff/founder-devadass-ambrose.jpg",
};

export const managementAnchor = person => (person.group === "officials" ? "official-" : "leader-") + (person.slug || person.role.toLowerCase());
export const managementProfileHref = person => "/" + profileGroupAnchor(person) + "/" + (person.slug || person.role.toLowerCase());

// URL fragments do not reach the server. Preserve shared links from the former
// Faculty leadership section before rendering the page.
export function legacyManagementDestination(path, hash) {
  const route = path.replace(/\/+$/, "") || "/";
  if (route !== "/staff") return null;
  if (hash === "#leadership" || hash === "#management") return "/about#management";
  if (management.some(person => hash === "#" + managementAnchor(person))) return "/about" + hash;
  return null;
}
