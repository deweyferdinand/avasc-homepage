import { management, managementAnchor, managementProfileHref } from "./managementData.js";
import "./management.css";

export default function ManagementProfilePage({ person }) {
  const designation = [person.office, person.designation || person.role].filter(Boolean).join(" · ");
  return (
    <main id="main" tabIndex={-1} className="management-profile-page">
      <section className="college-intro management-profile-intro" aria-labelledby="management-profile-title">
        <div className="container">
          <nav className="college-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span>
            <a href="/about">About</a><span aria-hidden="true">/</span>
            <a href="/about#management">College Management</a><span aria-hidden="true">/</span>
            <span aria-current="page">{person.office || person.designation || person.role}</span>
          </nav>
          <div className="management-profile-hero">
            <img className="management-profile-photo" src={`/staff/${person.role.toLowerCase()}.jpg`} alt="" width="320" height="384" fetchPriority="high" />
            <div>
              <p className="management-profile-designation">{designation}</p>
              <h1 className="hero-title management-profile-name" id="management-profile-title">{person.name}</h1>
              <p className="management-profile-qualifications">{person.qualifications}</p>
            </div>
          </div>
        </div>
      </section>
      <div className="container management-profile-content">
        <div className="management-profile-copy">
          <section aria-labelledby="profile-title" id="profile">
            <h2 id="profile-title" className="section-title">Profile</h2>
            <p>{person.profile}</p>
            <div className="management-sources">{person.profileSources.map(([label,href])=><a className="detail-link external-link" href={href} key={href}>{label} <span aria-hidden="true">↗</span></a>)}</div>
          </section>
          <section aria-labelledby="message-title" id="message" className="management-message">
            <h2 id="message-title" className="section-title">{person.personalMessage ? "Message from the Principal’s Desk" : "College message"}</h2>
            <p>{person.message}</p>
            <a href={person.personalMessage ? "https://avasctnj.edu.in/principal" : "https://avasctnj.edu.in/vision-and-mission"} className="detail-link external-link">{person.personalMessage ? "Based on the published Principal’s Desk message" : "Based on AVASC’s published vision and mission"} <span aria-hidden="true">↗</span></a>
          </section>
          <a className="button button-primary" href={`/about#${managementAnchor(person)}`}><span aria-hidden="true">←</span> Back to College Management</a>
        </div>
        <aside className="management-profile-aside" aria-label="Other management profiles">
          <h2>College Management</h2>
          {management.map(member=><a key={member.role} href={managementProfileHref(member)} aria-current={member.role===person.role ? "page" : undefined}><span>{member.office || member.designation || member.role}</span><strong>{member.name}</strong></a>)}
        </aside>
      </div>
    </main>
  );
}
