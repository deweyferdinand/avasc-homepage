import { founder, management, managementAnchor, managementProfileHref } from "./managementData.js";
import "./management.css";

export default function Management({ compact = false }) {
  return (
    <div className={`management-grid${compact ? " management-grid-compact" : ""}`}>
      {management.map(person => (
        <figure className="management-card" key={person.role} id={managementAnchor(person)} tabIndex={-1}>
          <div className="management-portrait">
            <img src={`/staff/${person.role.toLowerCase()}.jpg`} alt="" width="160" height="192" loading="lazy" decoding="async" />
          </div>
          <figcaption>
            <strong>{person.name}</strong>
            <span>{person.office ? `${person.office} · ${person.designation}` : person.designation || person.role}</span>
            <a className="management-profile-link" href={managementProfileHref(person)} aria-label={`View profile and message for ${person.name}`}>View profile &amp; message <span aria-hidden="true">→</span></a>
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
