import { jsx as baseJsx, jsxs as baseJsxs, Fragment } from "react/jsx-runtime";
import { jsxDEV as baseJsxDev } from "react/jsx-dev-runtime";
import { translate, language } from "./language.js";
const translatedProps = ["alt","title","placeholder","aria-label","aria-valuetext"];
function localizeChild(child) {
  return typeof child === "string" ? translate(child) : Array.isArray(child) ? child.map(localizeChild) : child;
}
function localized(type, props) {
  if (language !== "ta" || typeof type !== "string" || !props || props.translate === "no" || props.lang === "en") return props;
  const adjusted = {...props};
  // Values are never translated: application options, search filters, routes and form submissions remain stable.
  if (type === "option" && adjusted.value === undefined && typeof adjusted.children === "string") adjusted.value = adjusted.children;
  if (type !== "script" && type !== "style") adjusted.children = localizeChild(adjusted.children);
  for (const label of translatedProps) if (typeof adjusted[label] === "string") adjusted[label] = translate(adjusted[label]);
  return adjusted;
}
export function jsx(type, props, key) { return baseJsx(type, localized(type,props),key); }
export function jsxs(type, props, key) { return baseJsxs(type, localized(type,props),key); }
export function jsxDEV(type, props, key, isStaticChildren, source, self) { return baseJsxDev(type, localized(type,props),key,isStaticChildren,source,self); }
export { Fragment };
