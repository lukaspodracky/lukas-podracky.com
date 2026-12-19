// Theme toggle. Load it in <head> without defer, so the right theme is set before first paint.
// Any button with data-theme-toggle switches the theme. The browser bar colour follows along.
(() => {
  const KEY = "luk-theme";
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");

  // Storage can be blocked; the toggle then works for this page view only.
  const read = () => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  };
  const save = (theme) => {
    try {
      localStorage.setItem(KEY, theme);
    } catch {}
  };

  const current = () => root.dataset.theme ?? (system.matches ? "dark" : "light");
  const update = () => {
    const canvas = getComputedStyle(root).getPropertyValue("--luk-canvas").trim();
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar && canvas) bar.content = canvas;
    const next = current() === "dark" ? "light" : "dark";
    for (const button of document.querySelectorAll("[data-theme-toggle]"))
      button.setAttribute("aria-label", `Switch to ${next} theme`);
  };

  const load = () => {
    const saved = read();
    if (saved) root.dataset.theme = saved;
  };
  load();

  document.addEventListener("DOMContentLoaded", update);
  system.addEventListener("change", update);
  // The theme may have changed on another page: after the Back button, or in another tab.
  const reload = () => {
    load();
    update();
  };
  addEventListener("pageshow", (event) => event.persisted && reload());
  addEventListener("storage", (event) => event.key === KEY && reload());
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    save(next);
    update();
  });
})();
