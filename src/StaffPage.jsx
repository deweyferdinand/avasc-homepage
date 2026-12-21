import { useEffect, useRef, useState } from "react";
import departments from "./staff.json";
import "./staff.css";

export const leadership = [
  { role: "Bishop", designation: "Bishop of Tanjore", name: "Most. Rev. Dr. T. Sagayaraj" },
  { role: "Administrator", name: "Rev Fr Arone M" },
  { role: "Principal", name: "Dr A John Peter" },
  { role: "Secretary", designation: "Secretary and Correspondent", name: "Rev. Dr. A. John Zacharias" },
];

const normalize = value => value.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "");
const formatQualification = value => value.trim().replace(/,\s*/g, ", ").replace(/,\s*$/, "");
const plural = (count, singular, pluralForm = singular + "s") => count === 1 ? singular : pluralForm;

// Each portrait is a verified tile in the existing department image.
// The tile and original filename are recorded against the DOCX serial number in staff.json.
function FacultyPortrait({ department, photoCount, portrait }) {
  const [failed, setFailed] = useState(false);
  const columns = Math.min(4, photoCount);
  const rows = Math.ceil(photoCount / 4);
  const hasPhoto = portrait && !failed && columns > 0 && portrait.tile < columns * rows;

  return hasPhoto ? (
    <div className="faculty-portrait" data-photo-source={portrait.file}>
      <img
        src={`/staff/${department.toLowerCase().replaceAll(" ", "-")}.jpg`}
        alt=""
        loading="lazy"
        width={168 * columns}
        height={208 * rows}
        style={{
          width: `${columns * 100}%`,
          height: `${rows * 100}%`,
          left: `-${portrait.tile % columns * 100}%`,
          top: `-${Math.floor(portrait.tile / columns) * 100}%`,
        }}
        onError={() => setFailed(true)}
      />
    </div>
  ) : (
    <div className="faculty-portrait faculty-placeholder">
      <span className="placeholder-person" aria-hidden="true" />
      <span className="placeholder-text">Photo unavailable</span>
    </div>
  );
}

export default function StaffPage() {
  const params = new URLSearchParams(window.location.search);
  const initialDepartment = params.get("department") || "";
  const [selected, setSelected] = useState(departments.some(group => group.department === initialDepartment) ? initialDepartment : "");
  const [query, setQuery] = useState(params.get("q") || "");
  const departmentControl = useRef(null);
  const searchControl = useRef(null);
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  useEffect(() => {
    const url = new URL(window.location.href);
    const setParam = (key, value) => value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
    setParam("department", selected);
    setParam("q", query.trim());
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
  }, [selected, query]);
  const groups = departments
    .filter(group => !selected || group.department === selected)
    .map(group => ({
      ...group,
      members: group.members.filter(member => words.every(word => normalize(member.name + " " + member.qualification + " " + group.department).includes(word))),
    }))
    .filter(group => group.members.length);
  const count = groups.reduce((total, group) => total + group.members.length, 0);
  const browsing = words.length === 0 && !selected;

  function chooseDepartment(department) {
    setSelected(department);
    departmentControl.current?.focus();
  }

  function clearFilters() {
    setSelected("");
    setQuery("");
    searchControl.current?.focus();
  }

  return (
    <main id="main" tabIndex={-1} className="staff-directory">
      <section className="college-intro staff-intro" aria-labelledby="staff-title">
        <div className="container">
          <nav className="college-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Faculty &amp; staff</span></nav>
          <h1 className="hero-title" id="staff-title">Faculty &amp; staff</h1>
          <p>Academic year 2026–27</p>
          <div className="staff-intro-actions"><a className="staff-leadership-link" href="#departments">Browse departments ↓</a><a className="staff-leadership-link" href="#leadership">Meet college leadership ↓</a></div>
        </div>
      </section>
      <div className="container staff-content">
        <section id="departments" tabIndex={-1} aria-labelledby="directory-title">
          <h2 className="section-title" id="directory-title">Department directory</h2>
          <div className="staff-controls">
            <label className="staff-filter">Search faculty
              <input ref={searchControl} type="search" value={query} placeholder="Name, department or qualification" onChange={event => setQuery(event.target.value)} />
            </label>
            <label className="staff-filter">Department
              <select ref={departmentControl} value={selected} onChange={event => setSelected(event.target.value)}>
                <option value="">All departments</option>
                {departments.map(({ department }) => <option key={department}>{department}</option>)}
              </select>
            </label>
            <button type="button" className="staff-reset" disabled={!selected && !query} onClick={clearFilters}>Clear filters</button>
          </div>
          <p className="staff-results" role="status">{count} {plural(count, "staff member")} · {groups.length} academic and support {plural(groups.length, "group")}{browsing ? " — select a group to view staff." : ""}</p>
          {browsing ? (
            <div className="department-grid">
              {groups.map(({department, members}) => (
                <button key={department} type="button" onClick={() => chooseDepartment(department)}>
                  <span><strong>{department}</strong><small>{members.length} {plural(members.length, "staff member")}</small></span><span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          ) : groups.length ? groups.map(({ department, members, photoCount }) => (
            <section className="staff-group" key={department} aria-label={department}>
              <h3>{department}</h3>
              <ul className="faculty-grid">{members.map(({ name, qualification, serial, portrait }) => (
                <li className="faculty-card" key={serial}>
                  <FacultyPortrait department={department} photoCount={photoCount} portrait={portrait} />
                  <div className="faculty-details">
                    <strong>{name}</strong>
                    <p>{qualification ? formatQualification(qualification) : "Qualification not listed"}</p>
                  </div>
                </li>
              ))}</ul>
            </section>
          )) : <p className="staff-empty">No staff found. Try a different name or department.</p>}
        </section>
        <section id="leadership" tabIndex={-1} aria-labelledby="leadership-title">
          <h2 className="section-title" id="leadership-title">College leadership</h2>
          <div className="staff-leadership">{leadership.map(({ role, name, designation }) => (
            <figure key={role} id={"leader-" + role.toLowerCase()} tabIndex={-1}>
              <img src={`/staff/${role.toLowerCase()}.jpg`} alt="" width="120" height="150" loading="lazy" />
              <figcaption><strong>{name}</strong><span>{designation || role}</span></figcaption>
            </figure>
          ))}</div>
        </section>
      </div>
    </main>
  );
}
