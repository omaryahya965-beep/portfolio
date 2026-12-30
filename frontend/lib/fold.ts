/**
 * Long pages load in steps. Parts far below the first screen are skipped by the first layout,
 * then laid out one at a time while the browser is idle. This starts once the fonts are in, because every
 * font that arrives lays out all visible text again, and it is finished shortly after the page has loaded.
 * Without JavaScript nothing is skipped. The matching CSS is in styles/base.css.
 */
const STEPS = 12

/** Class for the nth part of a page that starts below the first screen, counted from 1. */
export const fold = (n: number) => `fold-${Math.min(n, STEPS)}`

const steps = Array.from({ length: STEPS }, (_, i) => i + 1)

/** Runs in <head>. A link to a section, a reload and the back button need real heights at once, so they skip this. */
export const foldBoot = `(function(d,w){var n=(w.performance&&performance.getEntriesByType&&performance.getEntriesByType("navigation")[0])||{};
if(n.type!=="navigate"||location.hash)return;d.dataset.fold="${steps.join(" ")}";
function idle(f){w.requestIdleCallback?requestIdleCallback(f,{timeout:200}):setTimeout(f,30)}
function all(){delete d.dataset.fold}
function next(){var f=d.dataset.fold;if(!f)return;f=f.split(" ").slice(1).join(" ");if(f){d.dataset.fold=f;d.offsetHeight;idle(next)}else all()}
function start(){if(!on){on=1;idle(next)}}var on;
document.addEventListener("DOMContentLoaded",function(){requestAnimationFrame(function(){document.fonts.ready.then(start)})});
w.addEventListener("load",function(){document.fonts.ready.then(start);setTimeout(all,1000)});
["click","keydown"].forEach(function(e){w.addEventListener(e,all,{capture:true,once:true})})})(document.documentElement,window)`
