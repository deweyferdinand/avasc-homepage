import SectionImage from "./SectionImage.jsx";
import Management, { FounderCard } from "./Management.jsx";
import { officials } from "./managementData.js";
import AdministrationTabs from "./AdministrationTabs.jsx";
import useCurrentSection from "./useCurrentSection.js";

const collegeSite = "https://avasctnj.edu.in";

const aboutSections = ["history", "madha", "mission", "profile", "management", "administration", "officials"];

export default function AboutPage() {
  const active = useCurrentSection(aboutSections);
  return (
    <main id="main" tabIndex={-1} className="college-about">
      <section className="college-intro" aria-labelledby="college-title">
        <div className="container">
          <nav aria-label="Breadcrumb" className="college-breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">About</span>
          </nav>
          <div className="college-intro-grid">
            <div>
              <h1 id="college-title" className="hero-title">About <em>AVASC</em></h1>
              <p className="college-lead">Annai Vailankanni Arts and Science College opened in
                Thanjavur in 2009 to make higher education accessible to students across rural
                and urban communities.</p>
            </div>
            <figure>
              <SectionImage
                name="college-entrance"
                alt="The curved entrance canopy and blue façade at Bishop Sundaram Campus."
                sizes="(max-width: 740px) 94vw, (max-width: 1312px) 56vw, 710px"
                priority
              />
              <figcaption>Bishop Sundaram Campus, Thanjavur</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <div className="container college-body">
        <nav aria-label="On this page" className="college-index">
          <h2>On this page</h2>
          <a href="#history" aria-current={active === "history" ? "location" : undefined}>Our history</a>
          <a href="#madha" aria-current={active === "madha" ? "location" : undefined}>Annai Velankanni</a>
          <a href="#mission" aria-current={active === "mission" ? "location" : undefined}>Vision and mission</a>
          <a href="#profile" aria-current={active === "profile" ? "location" : undefined}>College profile</a>
          <a href="#management" aria-current={active === "management" ? "location" : undefined}>College Management</a>
          <a href="#administration" aria-current={active === "administration" ? "location" : undefined}>Administration</a>
          <a href="#officials" aria-current={active === "officials" ? "location" : undefined}>Officials</a>
          <a href="/resources#governance">Governance resources</a>
        </nav>
        <div className="college-story">
          <section id="history" tabIndex={-1} aria-labelledby="history-title">
            <h2 className="section-title" id="history-title">Our history</h2>
            <section id="madha" className="history-devotion" data-section-bounded tabIndex={-1} aria-labelledby="madha-title">
              <h3 className="history-devotion-title" id="madha-title">Annai Velankanni</h3>
              <p>Annai Velankanni, honoured as Our Lady of Good Health, is reflected in the college name and its Catholic heritage.</p>
              <figure className="college-devotion">
                <SectionImage
                  name="annai-velankanni-matha"
                  alt="Annai Velankanni in her traditional golden sari and red-and-gold crown, holding the crowned infant Jesus and a sceptre."
                  sizes="(max-width: 740px) 94vw, (max-width: 1120px) 62vw, 704px"
                />
                <figcaption>Annai Velankanni (Our Lady of Good Health)</figcaption>
              </figure>
            </section>
              <p>Annai Vailankanni Arts and Science College was founded by Bishop M. Devadass Ambrose to widen access to higher education for young people of every community, regardless of their social or economic circumstances.</p>
            <FounderCard />
            <p>The governing body approved the establishment of the college on 26 August 2008. The Government of Tamil Nadu approved its opening through G.O. 17 dated 8 June 2009. Classes began in V.O.C. Nagar, Thanjavur, in the 2009–10 academic year.</p>
            <p>On 19 September 2009, the governing body approved the new premises at Bishop Sundaram Campus on Pudukkottai Road. Teaching began there on 16 June 2010, with four departments, 69 students, six faculty members and around 35 non-teaching staff.</p>
            <p>The college has since developed its academic facilities, campus environment and opportunities for sports, arts and community service. Its founding commitment remains education rooted in ethical values and the development of responsible graduates.</p>
            <p className="college-history-source">Based on the college's published institutional history.</p>
            </section>
          <section id="mission" tabIndex={-1} aria-labelledby="mission-title">
            <h2 className="section-title" id="mission-title">Vision and mission</h2>
            <p>AVASC connects academic study with ethical judgment. Its vision gives physical
              health, emotional balance and service to others a place alongside preparation for work.</p>
            <p>The college’s mission includes widening access for rural students, developing
              communication and independent study skills, and helping graduates take responsibility
              for the communities in which they live.</p>
            <a className="college-reference external-link" href={`${collegeSite}/vision-and-mission`}>Official vision and mission source <span aria-hidden="true">↗</span></a>
          </section>
          <section id="profile" tabIndex={-1} aria-labelledby="profile-title">
            <h2 className="section-title" id="profile-title">College profile</h2>
            <dl className="college-facts">
              <div><dt>Established</dt><dd>2009</dd></div>
              <div><dt>Management</dt><dd>Diocese of Tanjore Society</dd></div>
              <div><dt>Campus area</dt><dd>12.48 acres</dd></div>
              <div><dt>Affiliating university</dt><dd>Bharathidasan University, Tiruchirappalli</dd></div>
              <div><dt>College type</dt><dd>Coeducational, self-financing</dd></div>
              <div><dt>UGC recognition</dt><dd>Sections 2(f) and 12(B)</dd></div>
              <div><dt>Programmes</dt><dd>16 undergraduate, 9 postgraduate, 4 doctoral</dd></div>
              <div><dt>Accreditation</dt><dd>NAAC A+ in the first cycle, with a score of 3.45</dd></div>
              <div><dt>Campus address</dt><dd>Bishop Sundaram Campus, Pudukkottai Road, Thanjavur, Tamil Nadu 613007</dd></div>
            </dl>
            <a className="college-reference external-link" href={`${collegeSite}/college-profile`}>Official college profile source <span aria-hidden="true">↗</span></a>
          </section>
          <section id="management" tabIndex={-1} aria-labelledby="management-title">
            <h2 className="section-title" id="management-title">College Management</h2>
            <Management compact />
          </section>
          <section id="administration" tabIndex={-1} aria-labelledby="administration-title">
            <h2 className="section-title" id="administration-title">Administration</h2>
            <AdministrationTabs />
          </section>
          <section id="officials" tabIndex={-1} aria-labelledby="officials-title">
            <h2 className="section-title" id="officials-title">Officials</h2>
            <Management compact members={officials} />
          </section>
        </div>
      </div>
    </main>
  );
}
