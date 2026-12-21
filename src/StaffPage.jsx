import { useState } from "react";
import departments from "./staff.json";
import "./staff.css";

const leadership = [
  { role: "Bishop", designation: "Bishop of Tanjore", name: "Most. Rev. Dr. T. Sagayaraj" },
  { role: "Administrator", name: "Rev Fr Arone M" },
  { role: "Principal", name: "Dr A John Peter" },
  { role: "Secretary", name: "Rev. Dr. A. John Zacharias" },
];

const normalize = value => value.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "");

export default function StaffPage() {
  const params = new URLSearchParams(window.location.search);
  const initialDepartment = params.get("department") || "";
  const [selected, setSelected] = useState(departments.some(group => group.department === initialDepartment) ? initialDepartment : "");
  const [query, setQuery] = useState(params.get("q") || "");
  const search = normalize(query.trim());
  const groups = departments
    .filter(group => !selected || group.department === selected)
    .map(group => ({
      ...group,
      members: group.members.filter(member => !search || normalize(member.name).includes(search) || normalize(member.qualification).includes(search) || normalize(group.department).includes(search)),
    }))
    .filter(group => group.members.length);
  const count = groups.reduce((total, group) => total + group.members.length, 0);
  const browsing = !search && !selected;

  return (
    <main id="main" className="staff-directory">
      <section className="college-intro staff-intro" aria-labelledby="staff-title">
        <div className="container">
          <nav className="college-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Faculty &amp; staff</span></nav>
          <h1 className="hero-title" id="staff-title">Faculty &amp; staff</h1>
          <p>Academic year 2026–27</p>
          <a className="staff-leadership-link" href="#leadership">Meet college leadership ↓</a>
        </div>
      </section>
      <div className="container staff-content">
        <section id="departments" aria-labelledby="directory-title">
          <h2 className="section-title" id="directory-title">Department directory</h2>
          <div className="staff-controls">
            <label className="staff-filter">Search faculty
              <input type="search" value={query} placeholder="Name or qualification" onChange={event => setQuery(event.target.value)} />
            </label>
            <label className="staff-filter">Department
              <select value={selected} onChange={event => setSelected(event.target.value)}>
                <option value="">All departments</option>
                {departments.map(({ department }) => <option key={department}>{department}</option>)}
              </select>
            </label>
            {(selected || query) && <button className="staff-reset" onClick={() => { setSelected(""); setQuery(""); }}>Clear filters</button>}
          </div>
          <p className="staff-results" role="status">{count} staff members · {groups.length} departments{browsing ? " — select a department to view staff." : ""}</p>
          {browsing ? (
            <div className="department-grid">
              {groups.map(({department, members}) => (
                <button key={department} onClick={() => setSelected(department)}>
                  <span><strong>{department}</strong><small>{members.length} staff members</small></span><span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          ) : groups.length ? groups.map(({ department, members, photoCount }) => (
            <section className="staff-group" key={department}>
              <h3>{department}</h3>
              <ul>{members.map(({ name, qualification }, index) => (
                <li key={name + index}>
                  <strong>{name}</strong><p>{qualification || "Qualification not listed"}</p>
                </li>
              ))}</ul>
              {!search && photoCount > 0 && <figure className="staff-gallery">
                <figcaption>Department photo gallery <small>Individual photo-to-name matching is pending.</small></figcaption>
                <img src={`/staff/${department.toLowerCase().replaceAll(" ", "-")}.jpg`}
                  alt={`Staff portraits from the Department of ${department}`}
                  width={168 * Math.min(4, photoCount)} height={208 * Math.ceil(photoCount / 4)} loading="lazy" />
              </figure>}
            </section>
          )) : <p className="staff-empty">No staff found. Try a different name or department.</p>}
        </section>
        <section id="leadership" aria-labelledby="leadership-title">
          <h2 className="section-title" id="leadership-title">College leadership</h2>
          <div className="staff-leadership">{leadership.map(({ role, name, designation }) => (
            <figure key={role}>
              <img src={`/staff/${role.toLowerCase()}.jpg`} alt="" width="120" height="150" loading="lazy" />
              <figcaption><strong>{name}</strong><span>{designation || role}</span></figcaption>
            </figure>
          ))}</div>
        </section>
      </div>
    </main>
  );
}
