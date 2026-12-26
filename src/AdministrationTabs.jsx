import { useRef, useState } from "react";
import { administrationSections } from "./administrationData.js";
import "./administration.css";

export default function AdministrationTabs() {
  const requested = new URLSearchParams(window.location.search).get("administration");
  const [selected, setSelected] = useState(() => Math.max(0, administrationSections.findIndex(item => item.id === requested)));
  const tabRefs = useRef([]);
  const active = administrationSections[selected];
  function select(index, focus = false) {
    setSelected(index);
    const url = new URL(window.location.href);
    url.searchParams.set("administration", administrationSections[index].id);
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
    if (focus) tabRefs.current[index]?.focus();
  }
  function onKeyDown(event, index) {
    let next;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % administrationSections.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index + administrationSections.length - 1) % administrationSections.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = administrationSections.length - 1;
    else return;
    event.preventDefault();
    select(next, true);
  }
  return (
    <div className="administration-layout">
      <div className="administration-tab-list" role="tablist" aria-label="Administration sections" aria-orientation="vertical">
        {administrationSections.map((item,index)=>(
          <button key={item.id} ref={el=>{tabRefs.current[index]=el;}} id={`admin-tab-${item.id}`} role="tab" type="button" tabIndex={selected===index ? 0 : -1} aria-selected={selected===index} aria-controls="administration-panel" onClick={()=>select(index)} onKeyDown={event=>onKeyDown(event,index)}>
            {item.title}<span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <div className="administration-panel" id="administration-panel" role="tabpanel" aria-labelledby={`admin-tab-${active.id}`} tabIndex={0}>
        <h3>{active.title}</h3>
        {active.source ? (
          <>
            <p>View the information currently published by the college.</p>
            <a className={`detail-link${active.external ? " external-link" : ""}`} href={active.source}>{active.sourceLabel} <span aria-hidden="true">{active.external ? "↗" : "→"}</span></a>
          </>
        ) : <p>Details for this section are yet to be provided by the college.</p>}
      </div>
    </div>
  );
}
