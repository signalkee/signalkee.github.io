(() => {
  const videos = [...document.querySelectorAll("video.card-preview")];
  if (!videos.length) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 767px)");
  const stopped = new Set();
  let requested = null;
  const buttons = new Map(videos.map((video) => [video, video.nextElementSibling]));
  const sync = (video) => {
    const button = buttons.get(video);
    button.setAttribute("aria-label", (video.paused ? "Play " : "Pause ") + video.getAttribute("aria-label"));

    button.classList.toggle("is-paused", video.paused);
  };

  // Rank by distance to the viewport center, including partially visible rows.
  function refresh() {
    const eligible = [];
    if (!document.hidden)
      for (const video of videos) {
        const r = video.getBoundingClientRect();
        const visible = Math.min(innerHeight, r.bottom) - Math.max(0, r.top);
        if (!r.height || r.right <= 0 || r.left >= innerWidth || visible < 0.45 * Math.min(innerHeight, r.height)) continue;
        if (stopped.has(video) || (reduced.matches && requested !== video)) continue;
        eligible.push({ video, distance: Math.abs(r.top + r.height / 2 - innerHeight / 2) });
      }
    if (!eligible.some((item) => item.video === requested)) requested = null;
    eligible.sort((a, b) => Number(b.video === requested) - Number(a.video === requested) || a.distance - b.distance);
    const active = eligible.slice(0, narrow.matches ? 1 : 2).map((item) => item.video);
    for (const video of videos) if (!active.includes(video) && !video.paused) video.pause();
    for (const video of active) {
      if (!video.paused) continue;
      if (!video.hasAttribute("src")) video.src = video.dataset.src;
      video.muted = true;
      video.play().catch((error) => {
        if (error.name === "AbortError") return;
        stopped.add(video);
        sync(video);
      });
    }
  }
  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      refresh();
    });
  }
  for (const [video, button] of buttons) {
    button.hidden = false;
    sync(video);
    for (const event of ["play", "pause"]) video.addEventListener(event, () => sync(video));
    button.addEventListener("click", () => {
      if (video.paused) {
        stopped.delete(video);
        requested = video;
      } else {
        stopped.add(video);
        requested = null;
      }
      refresh();
    });
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  addEventListener("pageshow", schedule);
  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("toggle", schedule, true);
  reduced.addEventListener("change", () => {
    requested = null;
    refresh();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(schedule, { threshold: [0, 0.45, 1] });
    videos.forEach((v) => observer.observe(v));
  }
  refresh();
})();
