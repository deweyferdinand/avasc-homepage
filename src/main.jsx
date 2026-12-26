import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { legacyManagementDestination } from "./managementData.js";
import "./index.css";

function redirectLegacyManagement() {
  const destination = legacyManagementDestination(window.location.pathname, window.location.hash);
  if (!destination) return false;
  window.location.replace(destination);
  return true;
}

if (!redirectLegacyManagement()) {
  window.addEventListener("hashchange", redirectLegacyManagement);
  const rootElement = document.getElementById("root");
  createRoot(rootElement).render(
    <StrictMode>
      <App page={rootElement.dataset.page} path={window.location.pathname} />
    </StrictMode>,
  );
}

