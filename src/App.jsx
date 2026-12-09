import { useEffect, useRef, useState } from "react";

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
  { label: "About", target: "#about" },
  { label: "Academics", target: "#academics" },
  { label: "Admissions", target: "#admissions" },
  { label: "Research", target: "#research" },
  { label: "Campus Life", target: "#campus" },
  { label: "Student Services", target: "#services" },
  { label: "Placements", target: "#placements" },
];

const quickLinks = [
  { icon: "graduation", label: "Admissions", detail: "Process & guidance", href: "#admissions" },
  { icon: "book", label: "Programmes", detail: "Explore study pathways", href: "#academics" },
  { icon: "monitor", label: "Student ERP", detail: "Availability unverified", href: "#services" },
  { icon: "document", label: "Examinations", detail: "Resources & notices", href: "#services" },
  { icon: "calendar", label: "Academic calendar", detail: "Publication pending", href: "#updates" },
  { icon: "help", label: "Student support", detail: "Find the right service", href: "#services" },
];

const programmeCategories = [
  {
    eyebrow: "Pathway 01",
    title: "Undergraduate studies",
    copy: "Build strong foundations through structured academic study and a broader campus experience.",
  },
  {
    eyebrow: "Pathway 02",
    title: "Postgraduate studies",
    copy: "Deepen subject expertise and prepare for advanced professional or academic opportunities.",
  },
  {
    eyebrow: "Pathway 03",
    title: "Research & enrichment",
    copy: "Discover research, certificate and value-added learning when verified listings are published.",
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
    <Link className={`brand${compact ? " brand-compact" : ""}`} href="#top">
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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

  return (
    <>
      <Link className="skip-link" href="#main">
        Skip to main content
      </Link>
      <header id="top">
        <div className="utility-bar">
          <div className="container utility-inner">
            <span className="utility-note">Official information gateway</span>
            <nav aria-label="Utility navigation" className="utility-links">
              <Link href="#services">Student services</Link>
              <Link href="#community">Alumni</Link>
              <Link href="#contact">Contact</Link>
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
          <div className="search-notice" role="status">
            <div className="container">
              <Icon name="search" />
              <p>
                <strong>Site search is not yet connected.</strong> Use the navigation or contact the
                college for help finding information.
              </p>
              <Button ariaLabel="Close search notice" onClick={() => {
                setSearchOpen(false);
                searchButton.current?.focus();
              }}>
                <Icon name="close" />
              </Button>
            </div>
          </div>
        )}
        <div className="identity-bar">
          <div className="container identity-inner">
            <Brand />
          </div>
        </div>
        <div className="nav-shell">
          <div className="container nav-inner">
            <nav
              aria-label="Primary navigation"
              id="primary-navigation"
              className={`primary-nav${menuOpen ? " is-open" : ""}`}
            >
              {navItems.map((item) => (
                <Link href={item.target} key={item.label} onClick={closeMenu}>
                  {item.label}
                </Link>
              ))}
              <Link className="mobile-community-link" href="#community" onClick={closeMenu}>
                Alumni & community
              </Link>
            </nav>
            <Link className="button button-primary nav-cta" href="#admissions">
              Admission guide <Icon name="arrow" size={17} />
            </Link>
            <Button
              ref={menuButton}
              aria-controls="primary-navigation"
              ariaLabel={menuOpen ? "Close navigation" : "Open navigation"}
              className="menu-button"
              expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </Button>
          </div>
        </div>
      </header>

      <main id="main">
        <section aria-labelledby="notice-heading" className="notice-strip">
          <div className="container notice-inner">
            <span className="notice-label">Notice</span>
            <div>
              <Heading as={2} className="sr-only" id="notice-heading">
                Important institutional notice
              </Heading>
              <p>
                <strong>Admissions information:</strong> Current cycle dates and application details
                are awaiting official publication.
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
                Knowledge that opens <em>new possibilities.</em>
              </Heading>
              <p className="hero-lead">
                A clear starting point for exploring academic pathways, student services and life
                across the AVASC community.
              </p>
              <div className="hero-actions">
                <Link className="button button-gold" href="#academics">
                  Explore programmes <Icon name="arrow" />
                </Link>
                <Link className="button button-ghost" href="#about">
                  Discover AVASC
                </Link>
              </div>
              <p className="content-status">
                Provisional homepage — institutional content is subject to formal verification.
              </p>
            </div>
            <div
              className="hero-visual"
              role="img"
              aria-label="Abstract architectural illustration representing the AVASC campus"
            >
              <div className="sun-disc" />
              <div className="arch arch-one" />
              <div className="arch arch-two" />
              <div className="arch arch-three" />
              <div className="building-line building-line-one" />
              <div className="building-line building-line-two" />
              <span className="visual-caption">Approved campus photography pending</span>
            </div>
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

        <section aria-labelledby="about-title" className="section about-section" id="about">
          <div className="container split-layout">
            <div className="editorial-art" aria-hidden="true">
              <div className="art-block art-block-main">
                <span>AV</span>
                <small>Academic community</small>
              </div>
              <div className="art-block art-block-accent">Purpose</div>
              <div className="art-rule" />
            </div>
            <div className="about-copy">
              <SectionIntro
                id="about-title"
                eyebrow="Discover AVASC"
                title="An education shaped around curiosity, capability and community."
              />
              <p className="large-copy">
                AVASC is presented here as a connected academic community—one where learners can
                find their pathway, access the right support and take part in a wider culture of
                learning.
              </p>
              <p>
                Institutional history, mission, affiliation and accreditation details will be
                included after approval by the responsible content owners.
              </p>
              <Link className="text-link" href="#contact">
                Learn more about AVASC <Icon name="arrow" size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="evidence-title" className="evidence-section">
          <div className="container evidence-grid">
            <div>
              <span className="eyebrow eyebrow-light">Credibility, documented</span>
              <Heading className="evidence-title" id="evidence-title">
                Trust begins with information that can be verified.
              </Heading>
            </div>
            <div className="evidence-list">
              {["Institutional profile", "Academic portfolio", "Quality & accreditation"].map(
                (item, index) => (
                  <div className="evidence-item" key={item}>
                    <span>0{index + 1}</span>
                    <strong>{item}</strong>
                    <small>Official source pending</small>
                  </div>
                ),
              )}
            </div>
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
                title="Find the next step in your learning journey."
                copy="Explore programme categories before moving to verified course, eligibility and admission details."
              />
              <Link className="text-link" href="#contact">
                Request programme information <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="programme-grid">
              {programmeCategories.map((programme, index) => (
                <article className="programme-card" key={programme.title}>
                  <span className="programme-number">0{index + 1}</span>
                  <span className="eyebrow">{programme.eyebrow}</span>
                  <Heading as={3}>{programme.title}</Heading>
                  <p>{programme.copy}</p>
                  <Link
                    aria-label={`Explore ${programme.title}`}
                    className="circle-link"
                    href="#contact"
                  >
                    <Icon name="arrow" />
                  </Link>
                </article>
              ))}
            </div>
            <p className="verification-note">
              <Icon name="shield" size={17} /> Programme names, duration and eligibility will be
              published only after academic verification.
            </p>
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
                title="A clearer route from interest to enrolment."
                copy="Use this pathway to understand the steps. Official dates, criteria and application services remain subject to publication."
              />
              <Link className="button button-primary" href="#contact">
                Contact admissions <Icon name="arrow" />
              </Link>
            </div>
            <ol className="steps-list">
              {[
                ["Discover", "Review the approved programme portfolio."],
                ["Check eligibility", "Confirm criteria from the official admission guide."],
                ["Prepare", "Gather the documents listed for your pathway."],
                ["Apply", "Use the official portal when its availability is confirmed."],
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
                copy="A balanced view of academic life, student development and community participation."
              />
            </div>
            <div className="campus-layout">
              <div className="campus-feature">
                <div
                  className="campus-art"
                  aria-label="Photography placeholder for a verified AVASC learning environment"
                  role="img"
                >
                  <span>Approved campus image</span>
                  <small>awaiting content review</small>
                </div>
                <Heading as={3}>Spaces for learning and connection</Heading>
                <p>
                  Facilities and student-life information will be presented with verified details
                  and authentic AVASC photography.
                </p>
              </div>
              <div className="campus-links">
                {[
                  "Library & learning resources",
                  "Laboratories & classrooms",
                  "Sports & student activities",
                  "Clubs & community engagement",
                ].map((item, index) => (
                  <Link href="#contact" key={item}>
                    <span>0{index + 1}</span>
                    <strong>{item}</strong>
                    <Icon name="arrow" />
                  </Link>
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
                Discover official research activities, publications and opportunities as they are
                verified.
              </p>
              <Link href="#contact">
                Explore research <Icon name="arrow" size={17} />
              </Link>
            </article>
            <article id="placements">
              <span className="opportunity-icon">
                <Icon name="briefcase" />
              </span>
              <span className="eyebrow eyebrow-light">Careers & placements</span>
              <Heading as={3}>Preparing for what comes next.</Heading>
              <p>
                Access career guidance, skill development and recruiter information without
                unsupported outcome claims.
              </p>
              <Link href="#contact">
                Career development <Icon name="arrow" size={17} />
              </Link>
            </article>
          </div>
        </section>

        <section aria-labelledby="updates-title" className="section updates-section" id="updates">
          <div className="container">
            <div className="section-heading-row">
              <SectionIntro id="updates-title" eyebrow="News & updates" title="Stay connected with AVASC." />
              <Link className="text-link" href="#contact">
                View all updates <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className="updates-grid">
              <article className="featured-update">
                <span className="status-pill">Publication pending</span>
                <div>
                  <span className="eyebrow">Institutional news</span>
                  <Heading as={3}>Verified campus news will appear here.</Heading>
                  <p>
                    No fictional news or event information has been used in this provisional
                    homepage.
                  </p>
                </div>
              </article>
              <div className="update-list">
                {[
                  ["Admissions", "Current cycle notice", "Awaiting official dates"],
                  ["Academic", "Academic calendar", "Document not yet available"],
                  ["Events", "Upcoming events", "No verified events published"],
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
              copy="Each service has an independent status so unavailable systems never become a dead end."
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
                  <Link href="#contact">
                    Get assistance <Icon name="arrow" size={17} />
                  </Link>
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
                {["Current students", "Faculty & staff", "Alumni", "Recruiters & partners"].map(
                  (item) => (
                    <Link href="#contact" key={item}>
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
              <Heading id="contact-title">We’ll help you find the right next step.</Heading>
            </div>
            <div className="contact-actions">
              <p>
                Verified telephone, email, address and office hours are awaiting institutional
                approval.
              </p>
              <Link className="button button-gold" href="#top">
                Return to navigation <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-main">
          <div className="footer-brand">
            <Brand compact />
            <p>A provisional digital gateway for the AVASC academic community.</p>
            <span>Institutional contact details pending verification.</span>
          </div>
          {[
            ["Institution", ["About AVASC", "Leadership", "Departments", "Quality assurance"]],
            ["Academics", ["Programmes", "Admissions", "Academic calendar", "Research"]],
            ["Student services", ["ERP", "LMS", "Examinations", "Student support"]],
          ].map(([title, links]) => (
            <div className="footer-group" key={title}>
              <Heading as={3}>{title}</Heading>
              {links.map((link) => (
                <Link href="#contact" key={link}>
                  {link}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="container footer-bottom">
          <span>© AVASC. Content pending institutional approval.</span>
          <div>
            <Link href="#contact">Accessibility</Link>
            <Link href="#contact">Privacy</Link>
            <Link href="#contact">Sitemap</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
