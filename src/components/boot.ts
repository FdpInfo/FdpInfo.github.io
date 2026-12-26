import { THEME_KEY } from "@/lib/theme";
import { MODS_KEY } from "@/gui/live";
import { DEFAULT_LOCALE, LOCALE_KEY, TRANSLATED, type Locale } from "@/lib/i18n/config";

const APPEARANCE = `var d=document.documentElement,s={getItem:function(){return null}};try{s=localStorage}catch(e){}var t=(s.getItem("${THEME_KEY}")||"").split("|"),m=s.getItem("${MODS_KEY}");if(t.length>3){d.dataset.theme=t[1];for(var i=2;i<t.length;i+=2)d.style.setProperty(t[i],t[i+1])}if(m===null&&matchMedia("(prefers-reduced-motion: reduce)").matches)m="HUD";if(m!==null)d.dataset.mods=m;`;

const LANGUAGE = `var l=(new URLSearchParams(location.search).get("lang")||s.getItem("${LOCALE_KEY}")||navigator.language||"").toLowerCase();if(/^(cn|${TRANSLATED.map(({ code }) => code).join("|")})/.test(l)){d.dataset.wait="";setTimeout(function(){delete d.dataset.wait},1600)}`;

export function bootScript(locale: Locale): string {
  return `try{${APPEARANCE}${locale === DEFAULT_LOCALE ? LANGUAGE : ""}}catch(e){}`;
}
