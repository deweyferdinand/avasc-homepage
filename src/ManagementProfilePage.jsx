import { management, officials, managementAnchor, managementProfileHref, profileName, profileGroup, profileGroupAnchor } from "./managementData.js";
import { ProfilePortrait } from "./Management.jsx";
import "./management.css";

export default function ManagementProfilePage({ person }) {
  const designation = [person.office, person.designation || person.role].filter(Boolean).join(" \u2014 ");
  const group = profileGroup(person);
  const groupAnchor = profileGroupAnchor(person);
  const members = groupAnchor === "officials" ? officials : management;
  return (
    <main id="main" tabIndex={-1} className="management-profile-page">
      <section className="college-intro management-profile-intro" aria-labelledby="management-profile-title">
        <div className="container">
          <nav className="college-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span>
            <a href="/about">About</a><span aria-hidden="true">/</span>
            <a href={`/about#${groupAnchor}`}>{group}</a><span aria-hidden="true">/</span>
            <span aria-current="page">{person.office || person.designation || person.role}</span>
          </nav>
          <div className={`management-profile-hero${person.officePhoto ? " management-profile-hero-office" : ""}`}>
            <ProfilePortrait person={person} full />
            <div>
              {person.name && <p className="management-profile-designation">{designation}</p>}
              <h1 className="hero-title management-profile-name" id="management-profile-title">{profileName(person)}</h1>
              {person.qualifications && <p className="management-profile-qualifications">{person.qualifications}</p>}
            </div>
          </div>
        </div>
      </section>
      <div className="container management-profile-content">
        <div className="management-profile-copy">
          <section aria-labelledby="profile-title" id="profile">
            <h2 id="profile-title" className="section-title">Profile</h2>
            <p>{person.profile || "The official profile is not currently available."}</p>
            {person.profileSources?.length > 0 && <div className="management-sources">{person.profileSources.map(([label,href])=><a className={`detail-link${href.startsWith("https://") ? " external-link" : ""}`} href={href} key={href}>{label} <span aria-hidden="true">{href.startsWith("https://") ? "↗" : "→"}</span></a>)}</div>}
          </section>
          <section aria-labelledby="message-title" id="message" className="management-message">
            <h2 id="message-title" className="section-title">{person.personalMessage ? "Message from the Principal's Desk" : groupAnchor === "officials" ? "Message" : "College message"}</h2>
            <p>{person.message || "A message from this office is not currently available."}</p>
            {person.message && groupAnchor === "management" && <a href={person.personalMessage ? "https://avasctnj.edu.in/principal" : "https://avasctnj.edu.in/vision-and-mission"} className="detail-link external-link">{person.personalMessage ? "Based on the published Principal's Desk message" : "Based on AVASC's published vision and mission"} <span aria-hidden="true">&#8599;</span></a>}
          </section>
          <a className="button button-primary" href={`/about#${managementAnchor(person)}`}><span aria-hidden="true">&#8592;</span> Back to {group}</a>
        </div>
        <aside className="management-profile-aside" aria-label={`Other ${group.toLowerCase()} profiles`}>
          <h2>{group}</h2>
          {members.map(member=><a key={managementAnchor(member)} href={managementProfileHref(member)} aria-current={managementAnchor(member)===managementAnchor(person) ? "page" : undefined}>{member.name && <span>{member.office || member.designation || member.role}</span>}<strong>{profileName(member)}</strong></a>)}
        </aside>
      </div>
    </main>
  );
}
