import { Children, isValidElement, useEffect, useRef, useState } from "react";
import DetailPage, { CampusPhotos, NoticeCards, PlacementEvidence, sitePages, enquiryHref } from "./DetailPage.jsx";
import { programmeHref, programmes } from "./admissionsData.js";
import { normalize, prioritySearchItems, searchSite, groupSearchResults } from "./search.js";
import AboutPage from "./AboutPage.jsx";
import StaffPage from "./StaffPage.jsx";
import Management from "./Management.jsx";
import ManagementProfilePage from "./ManagementProfilePage.jsx";
import LanguageSwitch from "./LanguageSwitch.jsx";
import { collegeProfiles, managementProfileHref } from "./managementData.js";
import ResourcesPage from "./ResourcesPage.jsx";
import { resourceGroups } from "./resourceContent.js";
import SectionImage from "./SectionImage.jsx";
import departments from "./staff.json";
import { official, programmeCategories, serviceGroups } from "./collegeContent.js";

const iconPaths = {
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v16h4.5a2.5 2.5 0 0 1 2.5 2.5z" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </>
  ),
  building: (
    <>
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-5h6v5" />
      <path d="M9 11h.01M15 11h.01" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  document: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </>
  ),
  external: (
    <>
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),
  graduation: (
    <>
      <path d="m2 10 10-5 10 5-10 5z" />
      <path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.8 9a2.3 2.3 0 1 1 3.7 1.8c-.9.6-1.5 1.1-1.5 2.2M12 17h.01" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 22h8M12 18v4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3-1.6 4.4L6 9l4.4 1.6L12 15l1.6-4.4L18 9l-4.4-1.6z" />
      <path d="m5 15-.8 2.2L2 18l2.2.8L5 21l.8-2.2L8 18l-2.2-.8zM19 3l-.6 1.4L17 5l1.4.6L19 7l.6-1.4L21 5l-1.4-.6z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      className="icon"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      {iconPaths[name]}
    </svg>
  );
}

function Link({ children, className="", href, ...props }) {
  const external=/^https?:\/\//i.test(href||"");
  const marked=external?Children.map(children,child=>isValidElement(child)&&child.type===Icon&&["arrow","chevron","external"].includes(child.props.name)?null:child):children;
  return <a {...props} href={href} className={className+(external?" is-external":"")}>{marked}{external&&<><span className="external-mark" aria-hidden="true">↗</span><span className="sr-only"> (external website)</span></>}</a>;
}

function Button({
  ariaLabel,
  ref,
  children,
  className = "",
  expanded,
  onClick,
  ...props
}) {
  return (
    <button
      {...props}
      ref={ref}
      aria-expanded={expanded}
      aria-label={ariaLabel}
      className={className}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function Heading({
  as = 2,
  children,
  className = "",
  id,
}) {
  const Tag = `h${as}`;
  return (
    <Tag className={className} id={id}>
      {children}
    </Tag>
  );
}

const courseAnchor = course => "programme-" + course.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
const navItems = [
  { label: "Home", target: "/" },
  { label: "About", target: "/about" },
  { label: "Academics", target: "/programmes" },
  { label: "Faculty", target: "/staff" },
  { label: "Admissions", target: "/admissions" },
  { label: "Campus life", target: "/campus" },
  { label: "Student services", target: "/student-services" },
  { label: "Placements", target: "/placements" },
  { label: "IQAC & NAAC", target: "/quality" },
  { label: "News", target: "/news" },
];
const mobileNavGroups = [
  ["College", [["Home","/"],["About","/about"],["College Management","/about#management"],["IQAC & NAAC","/quality"],["News","/news"]]],
  ["Study at AVASC", [["Programmes","/programmes"],["Faculty & staff","/staff"],["Admissions","/admissions"],["Research","/research"]]],
  ["Student life & support", [["Campus life","/campus"],["Hostel","/hostel"],["Student services","/student-services"],["Placements","/placements"],["Resources","/resources"]]],
  ["Connect", [["Alumni","/alumni"],["Contact","/contact"]]],
];

const quickLinks = [
  { icon: "graduation", label: "Admissions", detail: "Apply and get guidance", href: "/admissions" },
  { icon: "book", label: "Programmes", detail: "Degrees and duration", href: "/programmes" },
  { icon: "monitor", label: "Student ERP", detail: "Sign in", href: official.studentERP },
  { icon: "document", label: "Examinations", detail: "Forms and downloads", href: official.downloads },
  { icon: "calendar", label: "College notices", detail: "News and announcements", href: "/news" },
  { icon: "users", label: "Faculty & staff", detail: "Department directory", href: "/staff" },
];

function Brand({ compact = false }) {
  return (
    <Link className={`brand${compact ? " brand-compact" : ""}`} href="/" aria-label="Annai Vailankanni Arts and Science College home">
      <img
        alt="Annai Vailankanni Arts and Science College, affiliated to Bharathidasan University, accredited A plus by NAAC"
        className="official-logo"
        height="163"
        src="/header_avasc_2k25.png"
        width="1156"
      />
    </Link>
  );
}

function SectionIntro({
  id,
  eyebrow,
  title,
  copy,
  light = false,
}) {
  return (
    <div className={`section-intro${light ? " section-intro-light" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="section-title" id={id}>{title}</Heading>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function App({ page = "home", path = window.location.pathname }) {
  const isAbout = page === "about";
  const activeManagement = collegeProfiles.find(person=>managementProfileHref(person)===path.replace(/\/$/,""));
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInput = useRef(null);
  useEffect(() => { if (searchOpen) searchInput.current?.focus(); }, [searchOpen]);
  const menuButton = useRef(null);
  const searchButton = useRef(null);
  const navShell = useRef(null);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }));
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
        searchButton.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    function outside(event) {
      if (!navShell.current?.contains(event.target)) { setMenuOpen(false); setSearchOpen(false); }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menuOpen, searchOpen]);

  const closeMenu = () => { setMenuOpen(false); setSearchOpen(false); };
  function navCurrent(target) {
    const current=path.replace(/\/$/,"")||"/";
    if(target===current) return "page";
    if(target==="/programmes"&&current.startsWith("/programmes/")) return "location";
    if(target==="/about"&&activeManagement) return "location";
    if(current==="/hostel"&&target==="/campus")return "location";
    return undefined;
  }
  const searchItems = [
    ...prioritySearchItems,
    ...Object.entries(sitePages).map(([href,[title,detail]])=>({href,title,detail})),
    ...navItems.map(item => ({ title: item.label, href: item.target, detail: item.target.startsWith("/#") ? "Homepage section" : "College page" })),
    { title: "Programmes and eligibility", href: "/programmes", detail: "Academic pathways" },
    { title: "College history", href: "/about#history", detail: "About AVASC" },
    { title: "Annai Velankanni", href: "/about#madha", detail: "Our Lady of Good Health · College heritage", keywords: "Vellankanni Madha Vailankanni Matha Velankanni Madha Arokia Matha" },
    { title: "College profile", href: "/about#profile", detail: "Institutional facts" },
    { title: "Vision and mission", href: "/about#mission", detail: "About AVASC" },
    { title: "Hostel accommodation", href: "/hostel", detail: "Campus life and facilities" },
    { title: "Alumni Association", href: "/alumni", detail: "Alumni and registration" },
    { title: "Contact and campus address", href: "/contact", detail: "Visit AVASC" },
    { title: "College notices", href: "/news", detail: "News and announcements" },
    { title: "Application status", href: official.application, detail: "Admissions" },
    ...serviceGroups.flatMap(group => group.links.map(([title, href]) => ({ title, href, detail: group.title }))),
    ...resourceGroups.flatMap(group => [
      { title: group.title, href: "/resources#" + group.id, detail: "College resources" },
      ...group.links.map(item => ({ title: item.label, href: item.href, detail: group.title, keywords: item.note })),
    ]),
    ...departments.flatMap(group => [
      { title: group.department, href: "/staff?department=" + encodeURIComponent(group.department) + "#departments", detail: "Department" },
      ...group.members.map(member => ({ title: member.name, href: "/staff?department=" + encodeURIComponent(group.department) + "&q=" + encodeURIComponent(member.name) + "#departments", detail: group.department, keywords: member.qualification })),
    ]),
  ];
  const words = normalize(searchQuery).split(" ").filter(Boolean);
  const results = searchSite(searchItems,searchQuery);
  const resultGroups=groupSearchResults(results);
  const activeProgramme=programmes.find(p=>p.href===(path.replace(/\/$/,"")) || (path.replace(/\/$/,"")==="/admissions"&&p.slug===new URLSearchParams(window.location.search).get("programme")));
  return (
    <>
      <Link className="skip-link" href="#main">
        Skip to main content
      </Link>
      <header id="top">
        <div className="utility-bar">
          <div className="container utility-inner">
            <span className="utility-note">Annai Vailankanni Arts and Science College</span>
            <nav aria-label="Utility navigation" className="utility-links">
              <Link href="/research">Research</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/alumni">Alumni</Link>
              <Link href="/contact">Contact</Link>
              <div className="language-switch-desktop"><LanguageSwitch /></div>
            </nav>
          </div>
        </div>
        <div className="identity-bar">
          <div className="container identity-inner">
            <Brand />
            <p className="mobile-brand-name" aria-hidden="true">Annai Vailankanni Arts and Science College</p>
          </div>
        </div>
      </header>
      <div className="nav-shell" ref={navShell}>
        <div className="container nav-inner">
          <Button
            ref={menuButton}
            aria-controls="primary-navigation"
            ariaLabel={menuOpen ? "Close menu" : "Open menu"}
            className="menu-button"
            expanded={menuOpen}
            onClick={() => { setSearchOpen(false); setMenuOpen(value => !value); }}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
            Menu
          </Button>
          <nav
            aria-label="Primary navigation"
            id="primary-navigation"
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
          >
            <div className="desktop-nav-links">{navItems.map(item => (
              <Link href={item.target} key={item.label} onClick={closeMenu} aria-current={navCurrent(item.target)}>
                {item.label}
              </Link>
            ))}</div>
            <div className="mobile-nav-groups">{mobileNavGroups.map(([title,links])=><div className="mobile-nav-group" key={title}><h2>{title}</h2><div>{links.map(([label,target])=><Link key={target} href={target} onClick={closeMenu} aria-current={navCurrent(target)}>{label}</Link>)}</div></div>)}</div>
          </nav>
          <div className="nav-actions">
            <div className="language-switch-mobile"><LanguageSwitch /></div>
            <Button
              ref={searchButton}
              ariaLabel={searchOpen ? "Close site search" : "Open site search"}
              aria-controls={searchOpen ? "site-search-panel" : undefined}
              className="nav-search"
              expanded={searchOpen}
              onClick={() => { setMenuOpen(false); setSearchOpen(value => !value); }}
            >
              <Icon name={searchOpen ? "close" : "search"} size={20} /><span>Search</span>
            </Button>
            <Link className="button button-primary nav-cta" href={enquiryHref(activeProgramme?.slug)} onClick={closeMenu}>
              Enquire <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
        {searchOpen && (
          <section className="site-search" id="site-search-panel" aria-label="Website search">
            <div className="container">
              <div className="site-search-top">
                <label htmlFor="site-search-input">Search AVASC</label>
                <Button ariaLabel="Close search" onClick={() => { setSearchOpen(false); searchButton.current?.focus(); }}><Icon name="close" /></Button>
              </div>
              <input id="site-search-input" ref={searchInput} type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Programmes, faculty, services…" />
              <p role="status">{words.length ? results.length + (results.length === 1 ? " result" : " results") : "Popular destinations"}</p>
              <div className="site-search-results">{resultGroups.map(group=><section className="search-result-group" key={group.title}><h3>{group.title}</h3><div>{group.items.slice(0,group.title==="Faculty & staff"?4:6).map(item=><Link href={item.href} key={item.href} onClick={closeMenu}><strong>{item.title}</strong><small>{item.detail}</small><Icon name="arrow" size={16}/></Link>)}</div>{group.items.length>(group.title==="Faculty & staff"?4:6)&&<p>{group.items.length} matches in this group. Refine your search to see a specific result.</p>}</section>)}</div>
              {results.length === 0 && <div className="search-recovery"><p>No results. Try a programme name or choose a popular destination:</p><Link href="/programmes">Programmes</Link><Link href="/admissions#fees">Fees</Link><Link href="/hostel">Hostel</Link><Link href="/student-services">Student services</Link><Link href="/contact">Contact the college</Link></div>}
            </div>
          </section>
        )}
      </div>

      {page === "staff" ? <StaffPage /> : isAbout ? <AboutPage /> : activeManagement ? <ManagementProfilePage person={activeManagement} /> : page === "resources" ? <ResourcesPage /> : page === "detail" ? <DetailPage path={path} /> : (
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="notice-heading" className="notice-strip">
          <div className="container notice-inner">
            <span className="notice-label">Notice</span>
            <div>
              <Heading as={2} className="sr-only" id="notice-heading">
                Important institutional notice
              </Heading>
              <p>
                <strong>Admissions:</strong> 2026–27 application deadlines have passed. Check published fees and enquire about the next intake.
              </p>
            </div>
            <Link href="/admissions">
              Admission information <Icon name="arrow" size={16} />
            </Link>
          </div>
        </section>

        <section aria-labelledby="hero-title" className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-content">
              <span className="eyebrow eyebrow-light">Welcome to AVASC</span>
              <Heading as={1} className="hero-title" id="hero-title">
                Education with ethics. <em>Excellence in life.</em>
              </Heading>
              <p className="hero-lead">
                Study at a coeducational college managed by the Diocese of Tanjore Society and affiliated to Bharathidasan University.
              </p>
              <div className="hero-actions">
                <Link className="button button-gold" href="/programmes">
                  Explore programmes <Icon name="arrow" />
                </Link>
                <Link className="button button-ghost" href="/about">
                  Discover AVASC
                </Link>
              </div>
            </div>
            <figure className="hero-visual">
              <SectionImage
                name="college-entrance"
                alt="The blue façade and curved entrance canopy of Annai Vailankanni Arts and Science College."
                priority
              />
              <figcaption>
                <span>Thanjavur campus</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-label="Frequently used services" className="quick-access">
          <div className="container quick-grid">
            {quickLinks.map((item) => (
              <Link className="quick-item" href={item.href} key={item.label}>
                <span className="quick-icon">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <strong>{item.label}</strong>
                  <small>{item.detail}</small>
                </span>
                <Icon name="chevron" size={17} />
              </Link>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="academics-title"
          className="section programmes-section"
          id="academics" tabIndex={-1}
        >
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro
                id="academics-title"
                title="Find your programme"
                copy="Explore 16 undergraduate, nine postgraduate and four doctoral programmes."
              />
              <Link className="text-link" href="/staff#departments">
                Explore departments <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="programme-grid">
              {programmeCategories.map(programme => (
                <article className="programme-card" key={programme.title}>
                  <Heading as={3}>{programme.title}</Heading>
                  <p className="programme-duration">{programme.duration}</p>
                  <ul className="programme-list">
                    {programme.courses.map(course => <li key={course} id={courseAnchor(course)} tabIndex={-1}><Link href={programmeHref(course)}>{course}<Icon name="chevron" size={17}/></Link></li>)}
                  </ul>
                </article>
              ))}
            </div>
            <p className="verification-note">
              <Icon name="shield" size={17} /> <a href={official.programmes}>View all programme details and entry requirements</a>.
            </p>
          </div>
        </section>

        <section aria-labelledby="about-title" className="section about-section" id="about" tabIndex={-1}>
          <div className="container split-layout">
            <SectionImage
                name="annai-velankanni-matha"
              className="about-image"
                alt="Annai Velankanni in her traditional golden sari and red-and-gold crown, holding the crowned infant Jesus and a sceptre."
            />
            <div className="about-copy">
              <SectionIntro
                id="about-title"
                title="A college rooted in service"
              />
              <p className="large-copy">
                Founded in 2009, AVASC welcomes students from diverse social and cultural backgrounds.
              </p>
              <p>
                The college promotes academic achievement, ethical responsibility and personal development as part of its Catholic educational mission.
              </p>
              <Link className="text-link" href="/about">
                Learn more about AVASC <Icon name="arrow" size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section management-section" id="management" tabIndex={-1} aria-labelledby="management-title">
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro id="management-title" title="College Management" />
              <Link className="text-link" href="/about#management">View college management <Icon name="arrow" size={17} /></Link>
            </div>
            <Management />
          </div>
        </section>

        <section
          aria-labelledby="admissions-title"
          className="section admissions-section"
          id="admissions" tabIndex={-1}
        >
          <div className="container admissions-grid">
            <div>
              <SectionIntro
                id="admissions-title"
                title="Admissions"
                copy="The college opened 2026–27 admissions on 22 April 2026. Published application deadlines have passed; the next intake is not confirmed."
              />
              <div className="admission-actions">
                <Link className="button button-primary" href="/admissions">View admissions and fees <Icon name="arrow" /></Link>
                <Link className="text-link" href="/contact">Contact the admissions office <Icon name="arrow" size={17} /></Link>
              </div>
            </div>
            <ol className="steps-list">
              {[
                ["Choose a programme", "Explore eligibility, subjects, historical seats and careers."],
                ["Check published charges", "2026–27: ₹2,000 UG admission fee; ₹1,000 miscellaneous fee in applicable semesters (not total tuition)."],
                ["Prepare your documents", "Marksheets, transfer certificate, ID and applicable category or scholarship documents."],
                ["Enquire for the next intake", "Confirm the new application dates, vacancies and complete fee statement."],
              ].map(([title, copy], index) => (
                <li key={title}>
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="campus-title" className="section campus-section" id="campus" tabIndex={-1}>
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro
                id="campus-title"
                title="Campus life and facilities"
                copy="Explore the learning spaces, accommodation and activities available at AVASC."
              />
            </div>
            <div className="campus-layout">
              <CampusPhotos compact/>
              <div className="campus-links">
                <Heading as={3}>Spaces for learning and connection</Heading>
                {[
                  ["Library and labs", "Library resources, science and computing labs, media studio and language lab."],
                  ["Connected campus", "Campus Wi-Fi, smart classrooms and seminar halls."],
                  ["Sports and student activities", "NCC, NSS, Youth Red Cross and student clubs."],
                  ["Student accommodation", "St. Joseph’s Boys Hostel and St. Agnes’ Girls Hostel."],
                ].map(([title, detail]) => (
                  <div className="campus-resource" key={title}><strong>{title}</strong><p>{detail}</p></div>
                ))}
                <div className="resource-actions">
                  <Link className="text-link" href={official.facilities}>Campus facilities <Icon name="arrow" size={17} /></Link>
                  <Link className="text-link" href={official.hostel}>Hostel information <Icon name="arrow" size={17} /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="opportunity-section" aria-label="Research and careers">
          <div className="container opportunity-grid">
            <article id="research" tabIndex={-1}>
              <span className="opportunity-icon">
                <Icon name="spark" />
              </span>
              <Heading as={2}>Research programmes</Heading>
              <p>
                Full-time and part-time Ph.D. programmes are offered in English, Commerce, Mathematics and Computer Science.
              </p>
              <Link href="/research">View doctoral programmes <Icon name="arrow" size={17} /></Link>
            </article>
            <article id="placements" tabIndex={-1}>
              <span className="opportunity-icon">
                <Icon name="briefcase" />
              </span>
              <Heading as={2}>Careers and placements</Heading>
              <p>
                The Placement Cell helps students prepare for careers through training, internships, recruitment support and guidance for further study.
              </p>
              <PlacementEvidence compact/>
              <Link href={official.placement}>View placement outcomes <Icon name="arrow" size={17} /></Link>
            </article>
          </div>
        </section>

        <section aria-labelledby="updates-title" className="section updates-section" id="updates" tabIndex={-1}>
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro id="updates-title" title="News and notices" copy="Published announcements and activity records from 2026 and earlier. Check current intake information before applying." />
            </div>
            <NoticeCards/>
            <Link className="text-link" href="/news">View all notices <Icon name="arrow" size={17}/></Link>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="section services-section"
          id="services" tabIndex={-1}
        >
          <div className="container">
            <SectionIntro
              id="services-title"
              title="Student services"
            />
            <div className="services-grid">
              {serviceGroups.map((group) => (
                <article key={group.title}>
                  <span className="service-icon">
                    <Icon name={group.icon} />
                  </span>
                  <Heading as={3}>{group.title}</Heading>
                  <ul>
                    {group.links.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href}><span>{label}</span><Icon name="arrow" size={16} /></Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="resource-directory-action">
              <Link className="button button-secondary" href="/resources#student-support">All student support committees <Icon name="arrow" /></Link>
              <Link className="text-link" href="/resources">Explore all college resources <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="community-title"
          className="section community-section"
          id="community" tabIndex={-1}
        >
          <div className="container community-grid">
            <div>
              <Heading id="community-title">Alumni and community</Heading>
            </div>
            <div>
              <p>
                The Alumni Association connects former students with the college and supports its academic and community activities.
              </p>
              <div className="audience-links">
                {[
                  ["Alumni Association", official.alumni],
                  ["Alumni registration", "/alumni"],
                  ["Faculty & staff", "/staff"],
                  ["Recruiters & partners", "/placements"],
                ].map(([label, href]) => (
                  <Link href={href} key={label}>{label}<Icon name="chevron" size={16} /></Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact" tabIndex={-1}>
          <div className="container contact-inner">
            <div>
              <Heading id="contact-title">Contact AVASC</Heading>
            </div>
            <div className="contact-actions">
              <p>
                Bishop Sundaram Campus, Pudukkottai Road, Thanjavur, Tamil Nadu 613007.
              </p>
              <p className="contact-phone"><a href="tel:+914362230434">04362-230434</a> · <a href="tel:+914362231434">04362-231434</a><br/><a href="tel:+914362233434">04362-233434</a> · <a href="tel:+914362234434">04362-234434</a></p>
              <p><a href="mailto:info@avasctnj.edu.in">info@avasctnj.edu.in</a><br/><a href="mailto:office@avasctnj.edu.in">office@avasctnj.edu.in</a></p>
              <Link className="button button-gold" href={official.contact}>
                Contact details and directions <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <Brand compact />
            <p>Annai Vailankanni Arts and Science College, Thanjavur.</p>
            <span>Bishop Sundaram Campus, Thanjavur 613007 · 04362-230434</span>
          </div>
          {[
            ["Institution", ["About AVASC", "College Management", "Faculty & staff", "Departments", "College profile", "College resources", "IQAC and NAAC"]],
            ["Academics", ["Programmes", "Admissions", "News and notices", "Research"]],
            ["Student services", ["Student ERP", "Scholarships", "Student support", "Contact"]],
          ].map(([title, links]) => (
            <div className="footer-group" key={title}>
              <Heading as={3}>{title}</Heading>
              {links.map((link) => (
                <Link href={({ "About AVASC": "/about", "College Management": "/about#management", "Faculty & staff": "/staff", Departments: "/staff#departments", "College profile": "/about#profile", "College resources": "/resources", "IQAC and NAAC": "/quality", Programmes: "/programmes", Admissions: "/admissions", "News and notices": "/news", "Student ERP": official.studentERP, Scholarships: official.scholarships, Research: "/research", "Student support": "/resources#student-support", Contact: "/contact" })[link]} key={link}>
                  {link}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="container footer-bottom">
          <span>© AVASC. Annai Vailankanni Arts and Science College.</span>
          <div>
            <Link href="#top">Back to top</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
