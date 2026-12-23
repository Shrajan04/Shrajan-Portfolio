if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  const previousMode = history.scrollRestoration;
  history.scrollRestoration = "manual";
  if (location.hash) {
    history.replaceState(history.state, "", location.pathname + location.search);
  }
  window.addEventListener("pageshow", () => {
    // Wait until the browser has finished restoring the history entry.
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "instant" });
      history.scrollRestoration = previousMode;
    }, 0);
  }, { once: true });
}
