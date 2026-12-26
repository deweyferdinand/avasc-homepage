import { useState } from "react";
import { resourceGroups } from "./resourceContent.js";
import { tamilText } from "./language.js";

const normalize = text => text.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]/gu, "");

export default function ResourcesPage() {
  const [query, setQuery] = useState("");
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  const groups = resourceGroups.map(group => ({
    ...group,
    links: group.links.filter(item => words.every(word =>
      normalize([group.title, item.label, item.note, tamilText(group.title), tamilText(item.label), tamilText(item.note)].join(" ")).includes(word))),
  })).filter(group => group.links.length);
  const count = groups.reduce((sum, group) => sum + group.links.length, 0);

  return (
    <main id="main" tabIndex={-1} className="resources-page">
      <section className="college-intro resources-intro" aria-labelledby="resources-title">
        <div className="container">
          <nav aria-label="Breadcrumb" className="college-breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Resources</span>
          </nav>
          <h1 id="resources-title" className="hero-title">College <em>resources</em></h1>
          <p className="college-lead">Find official college pages, statutory reports, learning platforms and student support services.</p>
        </div>
      </section>
      <div className="container resource-directory">
        <form className="resource-search" onSubmit={event => event.preventDefault()} role="search" aria-label="Filter college resources">
          <label htmlFor="resource-query">Find a resource</label>
          <div className="resource-search-controls">
            <input id="resource-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try IQAC, library or anti-ragging" />
            <button type="button" disabled={!query} onClick={() => setQuery("")}>Clear</button>
          </div>
          <p role="status">{count} {count === 1 ? "resource" : "resources"} across {groups.length} {groups.length === 1 ? "category" : "categories"}</p>
        </form>
        {groups.length > 0 ? (
          <div className="resource-layout">
            <nav className="college-index resource-index" aria-label="Resource categories">
              <h2>Categories</h2>
              {groups.map(group => <a href={"#" + group.id} key={group.id}>{group.title}</a>)}
            </nav>
            <div className="resource-groups">
              {groups.map(group => (
                <section className="resource-group" id={group.id} key={group.id} tabIndex={-1} aria-labelledby={group.id + "-title"}>
                  <h2 id={group.id + "-title"}>{group.title}</h2>
                  <p>{group.description}</p>
                  <ul>
                    {group.links.map(item => (
                      <li key={item.label}>
                        <a href={item.href}>
                          <span><strong>{item.label}</strong><small>{[item.note, item.href.startsWith("https://") ? (item.href.includes("avasctnj.edu.in") ? "Official college site" : "External site") : "On this website"].filter(Boolean).join(" · ")}</small></span>
                          <span aria-hidden="true" className="resource-arrow">{item.href.startsWith("https://") ? "↗" : "→"}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        ) : <div className="resource-empty"><h2>No matching resources</h2><p>Try a different term or clear your search to view all categories.</p></div>}
      </div>
    </main>
  );
}
