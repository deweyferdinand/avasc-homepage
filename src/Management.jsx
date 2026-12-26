import { founder, management, managementAnchor, managementProfileHref, managementPortrait, profileName } from "./managementData.js";
import "./management.css";

export function ProfilePortrait({ person, full = false }) {
  const photo = full && person.officePhoto ? person.officePhoto : managementPortrait(person);
  if (!photo) return <div className={`${full ? "management-profile-photo " : ""}management-placeholder`}><span className="placeholder-person" aria-hidden="true" /><span>Photo unavailable</span></div>;
  return <img className={full ? "management-profile-photo" : undefined} src={photo} alt={full && person.officePhoto ? `${profileName(person)} at the college office desk` : ""} width={full && person.officePhoto ? 1200 : 400} height={full && person.officePhoto ? 800 : 480} loading={full ? undefined : "lazy"} fetchPriority={full ? "high" : undefined} decoding="async" />;
}

export default function Management({ compact = false, members = management }) {
  return (
    <div className={`management-grid${compact ? " management-grid-compact" : ""}${members[0]?.group === "officials" ? " management-grid-officials" : ""}`}>
      {members.map(person => (
        <figure className="management-card" key={managementAnchor(person)} id={managementAnchor(person)} tabIndex={-1}>
          <div className="management-portrait">
            <ProfilePortrait person={person} />
          </div>
          <figcaption>
            <strong>{profileName(person)}</strong>
            {person.name && <span>{person.office ? `${person.office} · ${person.designation}` : person.designation || person.role}</span>}
            <a className="management-profile-link" href={managementProfileHref(person)} aria-label={`View profile and message for ${profileName(person)}`}>View profile &amp; message <span aria-hidden="true">→</span></a>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FounderCard() {
  return (
    <figure className="founder-card" id="founder" tabIndex={-1}>
      <img src={founder.photo} alt="" width="487" height="570" loading="lazy" decoding="async" />
      <figcaption>
        <span className="founder-role">Founder</span>
        <strong>{founder.name}</strong>
        <span>{founder.designation}</span>
      </figcaption>
    </figure>
  );
}
