export const administrationSections = [
  { id: "board-of-management", title: "Board of Management", source: "https://avasctnj.edu.in/management-board", sourceLabel: "View published Board of Management", external: true },
  { id: "governing-body", title: "Governing Body" },
  { id: "academic-council", title: "Academic Council" },
  { id: "college-council", title: "College Council" },
  { id: "iqac", title: "IQAC", source: "/quality#iqac", sourceLabel: "View IQAC information" },
  { id: "organogram", title: "Organogram" },
];

export const administrationHref = item => "/about?administration="+encodeURIComponent(item.id)+"#administration";
