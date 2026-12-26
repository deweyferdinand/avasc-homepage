import { useEffect, useState } from "react";

// Use the reading position rather than just the initial hash. The offset includes
// the sticky navigation and a small gap so headings remain visible.
export default function useCurrentSection(ids, enabled = true) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    function update() {
      frame = 0;
      const offset = (document.querySelector(".nav-shell")?.getBoundingClientRect().height || 60) + 70;
      let current = "";
      let lastTop = -Infinity;
      const hash = window.location.hash.slice(1);
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section) continue;
        const bounds = section.getBoundingClientRect();
        const top = bounds.top;
        if (section.hasAttribute("data-section-bounded") && bounds.bottom <= offset) continue;
        if (top <= offset && (Math.abs(top - lastTop) > 10 || hash === id)) { current = id; lastTop = top; }
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [ids, enabled]);
  return enabled ? active : "";
}
