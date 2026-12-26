import { language, chooseLanguage } from "./language.js";
export default function LanguageSwitch() {
  return <div className="language-switch" role="group" aria-label="Website language" translate="no">
    <button type="button" lang="en" aria-pressed={language==="en"} onClick={()=>chooseLanguage("en")} aria-label="English">EN</button>
    <button type="button" lang="ta" aria-pressed={language==="ta"} onClick={()=>chooseLanguage("ta")} aria-label="தமிழ்">தமிழ்</button>
  </div>;
}
