import { useEffect, useRef, useState } from "react";
import AboutPage from "./AboutPage.jsx";
import StaffPage from "./StaffPage.jsx";
import SectionImage from "./SectionImage.jsx";
import departments from "./staff.json";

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

function Link({ children, ...props }) {
  return <a {...props}>{children}</a>;
}

function Button({
  ariaLabel,
  children,
  className = "",
  expanded,
  onClick,
  ...props
}) {
  return (
    <button
      {...props}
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

const navItems = [
  { label: "About", target: "/about" },
  { label: "Academics", target: "/#academics" },
  { label: "Faculty", target: "/staff" },
  { label: "Admissions", target: "/#admissions" },
  { label: "Research", target: "/#research" },
  { label: "Campus Life", target: "/#campus" },
  { label: "Student Services", target: "/#services" },
  { label: "Placements", target: "/#placements" },
];

const quickLinks = [
  { icon: "graduation", label: "Admissions", detail: "Process & guidance", href: "#admissions" },
  { icon: "book", label: "Programmes", detail: "Explore study pathways", href: "#academics" },
  { icon: "monitor", label: "Student ERP", detail: "Student services", href: "#services" },
  { icon: "document", label: "Examinations", detail: "Resources & notices", href: "#services" },
  { icon: "calendar", label: "Academic calendar", detail: "Publication pending", href: "#updates" },
  { icon: "users", label: "Faculty & staff", detail: "Department directory", href: "/staff" },
];

const programmeCategories = [
  {
    eyebrow: "Pathway 01",
    title: "Undergraduate studies",
    copy: "Choose from 16 undergraduate programmes in languages, commerce, management, computing and science.",
  },
  {
    eyebrow: "Pathway 02",
    title: "Postgraduate studies",
    copy: "Explore nine postgraduate programmes, including MBA, M.Com., M.A. English and M.Sc. degrees.",
  },
  {
    eyebrow: "Pathway 03",
    title: "Doctoral research",
    copy: "Pursue doctoral research in English, Commerce, Mathematics or Computer Science.",
  },
];

const serviceGroups = [
  {
    icon: "monitor",
    title: "Digital learning",
    links: ["Student ERP", "Learning Management System"],
  },
  {
    icon: "document",
    title: "Academic resources",
    links: ["Examinations", "Academic calendar"],
  },
  {
    icon: "shield",
    title: "Student wellbeing",
    links: ["Welfare & support", "Grievance redressal"],
  },
];

function Brand({ compact = false }) {
  return (
    <Link className={`brand${compact ? " brand-compact" : ""}`} href="/#top">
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
      <span className="eyebrow">{eyebrow}</span>
      <Heading className="section-title" id={id}>{title}</Heading>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function App({ page = "home" }) {
  const isAbout = page === "about";
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInput = useRef(null);
  useEffect(() => { if (searchOpen) searchInput.current?.focus(); }, [searchOpen]);
  const menuButton = useRef(null);
  const searchButton = useRef(null);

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

  const closeMenu = () => setMenuOpen(false);
  const searchItems = [
    ...navItems.map(item => ({ title: item.label, href: item.target, detail: "Page or section" })),
    { title: "Programmes and eligibility", href: "/#academics", detail: "Academic pathways" },
    { title: "College history", href: "/about#history", detail: "About AVASC" },
    { title: "Vellankanni Madha", href: "/about#madha", detail: "College heritage" },
    { title: "College leadership", href: "/staff#leadership", detail: "Faculty & staff" },
    { title: "Contact and campus address", href: "/#contact", detail: "Visit AVASC" },
    { title: "News and academic calendar", href: "/#updates", detail: "Updates" },
    ...departments.flatMap(group => [
      { title: group.department, href: "/staff?department=" + encodeURIComponent(group.department) + "#departments", detail: "Department" },
      ...group.members.map(member => ({ title: member.name, href: "/staff?department=" + encodeURIComponent(group.department) + "&q=" + encodeURIComponent(member.name) + "#departments", detail: group.department })),
    ]),
  ];
  const words = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = words.length ? searchItems.filter(item => words.every(word => (item.title + " " + item.detail).toLowerCase().includes(word))) : searchItems.slice(0, 6);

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
              <Link href="/#services">Student services</Link>
              <Link href="/#community">Alumni</Link>
              <Link href="/#contact">Contact</Link>
              <Button
                ref={searchButton}
                ariaLabel={searchOpen ? "Close site search" : "Open site search"}
                className="utility-search"
                expanded={searchOpen}
                onClick={() => setSearchOpen((value) => !value)}
              >
                <Icon name="search" size={16} /> Search
              </Button>
            </nav>
          </div>
        </div>
        {searchOpen && (
          <section className="site-search" aria-label="Website search">
            <div className="container">
              <div className="site-search-top">
                <label htmlFor="site-search-input">Search AVASC</label>
                <Button ariaLabel="Close search" onClick={() => { setSearchOpen(false); searchButton.current?.focus(); }}><Icon name="close" /></Button>
              </div>
              <input id="site-search-input" ref={searchInput} type="search" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Search departments, faculty, admissions…" />
              <p role="status">{words.length ? results.length + " results" : "Popular destinations"}</p>
              <div className="site-search-results">{results.slice(0, 12).map((item, index) => <Link href={item.href} key={item.href + index} onClick={() => setSearchOpen(false)}><strong>{item.title}</strong><small>{item.detail}</small><Icon name="arrow" size={16} /></Link>)}</div>
              {results.length > 12 && <p>Showing the first 12 results. Refine your search for more specific results.</p>}
              {results.length === 0 && <p>No results. Try a different search.</p>}
            </div>
          </section>
        )}
        <div className="identity-bar">
          <div className="container identity-inner">
            <Brand />
          </div>
        </div>
        <div className="nav-shell">
          <div className="container nav-inner">
            <Button
              ref={menuButton}
              aria-controls="primary-navigation"
              ariaLabel={menuOpen ? "Close navigation" : "Open navigation"}
              className="menu-button"
              expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
              Menu
            </Button>
            <nav
              aria-label="Primary navigation"
              id="primary-navigation"
              className={`primary-nav${menuOpen ? " is-open" : ""}`}
            >
              {navItems.map((item) => (
                <Link
                  href={item.target}
                  key={item.label}
                  onClick={closeMenu}
                  aria-current={(isAbout && item.target === "/about") || (page === "staff" && item.target === "/staff") ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <Link className="mobile-community-link" href="/#contact" onClick={closeMenu}>Contact</Link>
              <Link className="mobile-community-link" href="/#community" onClick={closeMenu}>
                Alumni & community
              </Link>
            </nav>
            <Link className="button button-primary nav-cta" href="/#admissions">
              Admission guide <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </header>

      {page === "staff" ? <StaffPage /> : isAbout ? <AboutPage /> : (
      <main id="main">
        <section aria-labelledby="notice-heading" className="notice-strip">
          <div className="container notice-inner">
            <span className="notice-label">Notice</span>
            <div>
              <Heading as={2} className="sr-only" id="notice-heading">
                Important institutional notice
              </Heading>
              <p>
                <strong>Admissions information:</strong> Contact the college office for application dates, eligibility and available seats.
              </p>
            </div>
            <Link href="#admissions">
              View guidance <Icon name="arrow" size={16} />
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
                <Link className="button button-gold" href="#academics">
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
          id="academics"
        >
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro
                id="academics-title"
                eyebrow="Academic pathways"
                title="Explore academic pathways."
                copy="Explore undergraduate, postgraduate and doctoral programmes at AVASC."
              />
              <Link className="text-link" href="/staff#departments">
                Explore departments <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="programme-grid">
              {programmeCategories.map((programme) => (
                <article className="programme-card" key={programme.title}>

                  <Heading as={3}>{programme.title}</Heading>
                  <p>{programme.copy}</p>
                </article>
              ))}
            </div>
            <p className="verification-note">
              <Icon name="shield" size={17} /> <a href="https://avasctnj.edu.in/programmes-offered">View the official programme list and course durations</a>.
            </p>
          </div>
        </section>

        <section aria-labelledby="about-title" className="section about-section" id="about">
          <div className="container split-layout">
            <SectionImage
                name="velankanni-coast"
              className="about-image"
                alt="Watercolour of Vellankanni Madha holding the infant Jesus, with the white basilica beside the sea."
            />
            <div className="about-copy">
              <SectionIntro
                id="about-title"
                eyebrow="Discover AVASC"
                title="Education for personal growth and social responsibility."
              />
              <p className="large-copy">
                Founded in 2009, AVASC welcomes students from diverse social and cultural backgrounds.
              </p>
              <p>
                Read about the college’s beginnings in Thanjavur, its approach to education
                and its home at Bishop Sundaram Campus.
              </p>
              <Link className="text-link" href="/about">
                Learn more about AVASC <Icon name="arrow" size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="admissions-title"
          className="section admissions-section"
          id="admissions"
        >
          <div className="container admissions-grid">
            <div>
              <SectionIntro
                id="admissions-title"
                eyebrow="Admissions"
                title="Plan your admission to AVASC."
                copy="Explore the courses and contact the college office to confirm eligibility, application dates and required documents."
              />
              <Link className="button button-primary" href="#academics">
                Review academic pathways <Icon name="arrow" />
              </Link>
            </div>
            <ol className="steps-list">
              {[
                ["Discover", "Review the approved programme portfolio."],
                ["Check eligibility", "Confirm criteria from the official admission guide."],
                ["Prepare", "Gather the documents listed for your pathway."],
                ["Apply", "Check the official college website for application instructions."],
              ].map(([title, copy], index) => (
                <li key={title}>
                  <span>{index + 1}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="campus-title" className="section campus-section" id="campus">
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro
                id="campus-title"
                eyebrow="Life at AVASC"
                title="Learning extends beyond the classroom."
                copy="Study in a connected campus with specialist laboratories, library resources, sports and student clubs."
              />
            </div>
            <div className="campus-layout">
              <SectionImage
                name="campus-workshop"
                className="campus-image"
                alt="Stained-glass illustration of Vellankanni Madha and the infant Jesus surrounded by green and gold glass."
              />
              <div className="campus-links">
                <Heading as={3}>Spaces for learning and connection</Heading>
                {[
                  "Library, journals & research resources",
                  "Computer, science, media & language laboratories",
                  "Sports, NSS, NCC & Youth Red Cross",
                  "Student clubs & community outreach",
                ].map((item) => (
                  <div className="campus-resource" key={item}><strong>{item}</strong></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="opportunity-section">
          <div className="container opportunity-grid">
            <article id="research">
              <span className="opportunity-icon">
                <Icon name="spark" />
              </span>
              <span className="eyebrow eyebrow-light">Research & innovation</span>
              <Heading as={3}>Ideas grow through inquiry.</Heading>
              <p>
                Explore full-time and part-time doctoral programmes in four disciplines.
              </p>
            </article>
            <article id="placements">
              <span className="opportunity-icon">
                <Icon name="briefcase" />
              </span>
              <span className="eyebrow eyebrow-light">Careers & placements</span>
              <Heading as={3}>Preparing for what comes next.</Heading>
              <p>
                The Training and Placement Cell supports career readiness through guidance, skills training and industry interaction.
              </p>
            </article>
          </div>
        </section>

        <section aria-labelledby="updates-title" className="section updates-section" id="updates">
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro id="updates-title" eyebrow="News & updates" title="Stay connected with AVASC." />
            </div>
            <div className="updates-grid">
              <article className="featured-update">
                <span className="status-pill">Official updates</span>
                <div>
                  <span className="eyebrow">Institutional news</span>
                  <Heading as={3}>College announcements</Heading>
                  <p>
                    <a href="https://avasctnj.edu.in/">Read notices on the official college website.</a>
                  </p>
                </div>
              </article>
              <div className="update-list">
                {[
                  ["Admissions", "Current cycle notice", "Contact the admissions office"],
                  ["Academic", "Academic calendar", "Document not yet available"],
                  ["Events", "Upcoming events", "Check official announcements"],
                ].map(([category, title, status]) => (
                  <article key={title}>
                    <span>{category}</span>
                    <div>
                      <Heading as={3}>{title}</Heading>
                      <p>{status}</p>
                    </div>
                    <span className="unavailable-label">Pending</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="section services-section"
          id="services"
        >
          <div className="container">
            <SectionIntro
              id="services-title"
              eyebrow="Student gateway"
              title="Services and support, easier to find."
              copy="Find academic resources and student support services."
            />
            <div className="services-grid">
              {serviceGroups.map((group) => (
                <article key={group.title}>
                  <span className="service-icon">
                    <Icon name={group.icon} />
                  </span>
                  <Heading as={3}>{group.title}</Heading>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link}>
                        <span>{link}</span>
                        <small>Link verification pending</small>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="community-title"
          className="section community-section"
          id="community"
        >
          <div className="container community-grid">
            <div>
              <span className="eyebrow">One AVASC community</span>
              <Heading id="community-title">Students. Faculty. Alumni. Partners.</Heading>
            </div>
            <div>
              <p>
                AVASC’s institutional gateway is designed to serve every member of its wider
                community with clear routes to information and support.
              </p>
              <div className="audience-links">
                {["Current students", "Faculty & staff", "Recruiters & partners"].map(
                  (item) => (
                    <Link href={item === "Faculty & staff" ? "/staff" : item === "Current students" ? "#services" : item === "Recruiters & partners" ? "#placements" : "#community"} key={item}>
                      {item}
                      <Icon name="chevron" size={16} />
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <span className="eyebrow eyebrow-light">Need guidance?</span>
              <Heading id="contact-title">Visit our campus.</Heading>
            </div>
            <div className="contact-actions">
              <p>
                Bishop Sundaram Campus, Pudukkottai Road, Thanjavur, Tamil Nadu 613007. Call <a href="tel:+914362230434">04362-230434</a> or <a href="tel:+914362233434">04362-233434</a>.
              </p>
              <Link className="button button-gold" href="https://avasctnj.edu.in/contacts">
                Contact the college <Icon name="arrow" />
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
            ["Institution", ["About AVASC", "Faculty & staff", "Leadership", "Departments", "College profile"]],
            ["Academics", ["Programmes", "Admissions", "Academic calendar", "Research"]],
            ["Student services", ["Student support", "Academic calendar", "Contact"]],
          ].map(([title, links]) => (
            <div className="footer-group" key={title}>
              <Heading as={3}>{title}</Heading>
              {links.map((link) => (
                <Link href={({ "About AVASC": "/about", "Faculty & staff": "/staff", Leadership: "/staff#leadership", Departments: "/staff#departments", "College profile": "/about#profile", Programmes: "/#academics", Admissions: "/#admissions", "Academic calendar": "/#updates", Research: "/#research", "Student support": "/#services", Contact: "/#contact" })[link]} key={link}>
                  {link}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="container footer-bottom">
          <span>© AVASC. Content pending institutional approval.</span>
          <div>
            <Link href="/#top">Back to top</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
