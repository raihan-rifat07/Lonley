// Thin client-side wrapper around the vendored vanilla toast lib
// (public/vendor/toast/toast.js, loaded via <Script> in app/layout.js).
// The vendored lib is a plain-JS port of sileo (MIT) and still exposes
// itself as window.sileo — only the file/folder names were cleaned up.
// Safe to call from anywhere client-side: no-ops when the script has not
// loaded yet (e.g. during SSR). Every toast gets a unique id — the lib
// defaults every toast's id to 'sileo-default', which would make a second
// toast update the first instead of stacking.

let inited = false;

export function notifyToast(type, title, description) {
  if (typeof window === "undefined") return null;

  const sileo = window.sileo;
  if (!sileo) return null;

  if (!inited) {
    try {
      // Dark theme = light pill, readable on both the black archive pages
      // and the cream request/admin pages. Default position: top-right.
      sileo.init({ position: "top-right", theme: "dark" });
    } catch {
      // init is best-effort; toasts still work with the lib defaults.
    }
    inited = true;
  }

  const id = `toast-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const show = sileo[type] || sileo.show;

  try {
    return show.call(sileo, {
      title,
      description: description || undefined,
      id,
    });
  } catch {
    return null;
  }
}
