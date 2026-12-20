// A full reload during a cold route compilation can interrupt a push before
// Next has updated the address bar. Only resume that exact interrupted visit.
const storageKey = "scripticx:interrupted-navigation";
const maxAge = 30_000;
let pending: { from: string; to: string; started: number } | undefined;

export function onRouterTransitionStart(href: string, type: "push" | "replace" | "traverse") {
  pending = undefined;
  if (type !== "push") return;
  const target = new URL(href, location.href);
  if (target.origin !== location.origin || target.pathname === location.pathname) return;
  pending = { from: location.href, to: target.href, started: Date.now() };
}

window.addEventListener("pagehide", event => {
  const visit = pending;
  pending = undefined;
  if (event.persisted || !visit || visit.from !== location.href || Date.now() - visit.started > maxAge) return;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(visit));
  } catch {
    // Storage can be disabled. Normal link navigation still works.
  }
});

function resumeNavigation() {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (!saved) return;
    sessionStorage.removeItem(storageKey);
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (navigation?.type !== "reload") return;
    const { from, to, started } = JSON.parse(saved);
    if (pending || from !== location.href || !Number.isFinite(started) || Date.now() - started > maxAge) return;
    const target = new URL(to);
    if (target.origin === location.origin && target.pathname !== location.pathname) {
      location.assign(target.href);
    }
  } catch {
    // Ignore unavailable storage or invalid recovery data.
  }
}

// Assigning before the current document finishes loading can replace the
// history entry, so Back would skip the page the visitor clicked from.
if (document.readyState === "complete") resumeNavigation();
else window.addEventListener("pageshow", () => setTimeout(resumeNavigation, 0), { once: true });
