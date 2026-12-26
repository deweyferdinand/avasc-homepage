import translations from "./tamil.json" with { type: "json" };

const STORAGE_KEY = "avasc-language";
export function getLanguage() {
  if (typeof window === "undefined") return "en";
  const selected = new URLSearchParams(window.location.search).get("lang");
  try {
    if (selected === "ta" || selected === "en") {
      localStorage.setItem(STORAGE_KEY, selected);
      return selected;
    }
    return localStorage.getItem(STORAGE_KEY) === "ta" ? "ta" : "en";
  } catch { return selected === "ta" ? "ta" : "en"; }
}
export const language = getLanguage();
export function chooseLanguage(next) {
  if (next === language || !["en","ta"].includes(next)) return;
  try { localStorage.setItem(STORAGE_KEY, next); } catch {}
  const address = new URL(location.href);
  address.searchParams.set("lang", next);
  location.assign(address.href);
}
const key = text => text.replace(/\s+/g, " ").trim();
export function tamilText(text) {
  if (typeof text !== "string") return text;
  const normalized = key(text);
  const found = translations[normalized] || translations[normalized.replace(/[’]/g,"'").replace(/[–—]/g,"-")];
  if (found) return text.replace(/[^\s][\s\S]*[^\s]|[^\s]/,()=>found);
  const compound = normalized.split(/ (?:·|—|–|\|) /);
  if (compound.length > 1) {
    const parts = compound.map(part=>translations[part] || part);
    if (parts.some((part,i)=>part!==compound[i])) return parts.join(" · ");
  }
  const suffix = ["fees and seats","eligibility","subjects and syllabus","careers"].find(s=>normalized.endsWith(" "+s));
  if (suffix) {
    const prefix=normalized.slice(0,-suffix.length-1);
    if(translations[prefix]&&translations[suffix]) return translations[prefix]+" "+translations[suffix];
  }
  if (normalized.startsWith("Enquire about ")) return tamilText(normalized.slice(14))+" குறித்து விசாரிக்க";
  if (normalized.startsWith("View profile and message for ")) return tamilText(normalized.slice(29))+" சுயவிவரம் மற்றும் செய்தியைப் பார்க்க";
  if (normalized.startsWith("Historical sanctioned strength recorded in the 2023 NAAC self-study report: ")) {
    const count = normalized.match(/\d+\. This is not today's vacancy count\./)?.[0]?.split(".")[0];
    if (count) return "2023 NAAC சுய ஆய்வு அறிக்கையில் குறிப்பிடப்பட்ட முந்தைய அனுமதிக்கப்பட்ட இடங்கள்: "+count+". இது தற்போதைய காலியிட எண்ணிக்கை அல்ல.";
  }
  return text;
}
export const translate = text => language === "ta" ? tamilText(text) : text;

if (typeof document !== "undefined") {
  document.documentElement.lang = language;
  if (language === "ta") document.title = document.title.split(" | ").map(tamilText).join(" | ");
}
