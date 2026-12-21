import { useState } from "react";
import departments from "./staff.json";
import "./staff.css";

const leadership = [
  { role: "Bishop" },
  { role: "Secretary", name: "Rev. Dr. A. John Zacharias" },
  { role: "Principal" },
  { role: "Administrator", name: "Arone" },
];

export default function StaffPage() {
  const [selected, setSelected] = useState("");
  return (
    <main id="main" className="staff-directory">
      <header className="college-intro">
        <div className="container">
          <nav className="college-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / Faculty &amp; staff</nav>
          <h1 className="hero-title">Faculty &amp; staff</h1>
          <p>Academic year 2026–27</p>
        </div>
      </header>
      <div className="container staff-content">
        <section id="leadership">
          <h2 className="section-title">College leadership</h2>
          <div className="staff-leadership">{leadership.map(({ role, name }) => (
            <figure key={role}>
              <img src={`/staff/${role.toLowerCase()}.jpg`} alt="" width="120" height="150" />
              <figcaption>{name && <><strong>{name}</strong><br /></>}{role}</figcaption>
            </figure>
          ))}</div>
        </section>
        <section id="departments">
          <h2 className="section-title">Department directory</h2>
          <label className="staff-filter">Department
            <select value={selected} onChange={event => setSelected(event.target.value)}>
              <option value="">All departments</option>
              {departments.map(({ department }) => <option key={department}>{department}</option>)}
            </select>
          </label>
          {departments.filter(group => !selected || group.department === selected).map(({ department, members, photoCount }) => (
            <section className="staff-group" key={department}>
              <h3>{department}</h3>
              <figure className="staff-gallery">
                <figcaption>Department photos</figcaption>
                <img src={`/staff/${department.toLowerCase().replaceAll(" ", "-")}.jpg`}
                  alt={`Staff portraits from the Department of ${department}`}
                  width={168 * Math.min(4, photoCount)} height={208 * Math.ceil(photoCount / 4)} loading="lazy" />
              </figure>
              <h4>Staff and qualifications</h4>
              <ul>{members.map(({ name, qualification }) => (
                <li key={name}>
                  <div><strong>{name}</strong><p>{qualification}</p></div>
                </li>
              ))}</ul>
            </section>
          ))}
        </section>
      </div>
    </main>
  );
}
