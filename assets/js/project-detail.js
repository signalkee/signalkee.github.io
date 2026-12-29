// Controls for research detail pages. Keep native controls until enhancement succeeds.
(() => {
  const root = document.querySelector(".project-v2");
  if (!root) return;
  const icons = {
    play: "M7 4v16l13-8z",
    pause: "M7 5v14M17 5v14",
    restart: "M3 10a9 9 0 1 1 2 8M3 4v6h6",
    close: "M5 5l14 14M19 5L5 19",
    zoom: "M5 12h14M12 5v14",
    fit: "M5 12h14",
  };
  function label(button, icon, title) {
    if (button.title === title) return;
    button.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      icons[icon] +
      '" fill="' +
      (icon === "play" ? "currentColor" : "none") +
      '" stroke="currentColor" stroke-width="' +
      (icon === "pause" ? 4 : 2) +
      '" stroke-linejoin="round"/></svg>';
    button.title = title;
    button.setAttribute("aria-label", title);
  }
  function control(parent, icon, title, action) {
    const button = document.createElement("button");
    button.type = "button";
    label(button, icon, title);
    button.addEventListener("click", action);
    parent.append(button);
    return button;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = matchMedia("(max-width: 767px)");
  let preferred = null,
    raf = 0;
  const units = [];
  function schedule() {
    if (!raf) raf = requestAnimationFrame(refresh);
  }
  function refresh() {
    raf = 0;
    const eligible = [];
    for (const unit of units) {
      const r = unit.target.getBoundingClientRect();
      const seen = Math.min(innerHeight, r.bottom) - Math.max(72, r.top);
      if (
        !document.hidden &&
        !viewer.open &&
        r.height &&
        seen >= Math.min(r.height, innerHeight - 72) * 0.4 &&
        !unit.paused &&
        (!reduced.matches || preferred === unit)
      ) {
        unit.distance = Math.abs(r.top + r.height / 2 - innerHeight / 2);
        eligible.push(unit);
      }
    }
    if (!eligible.includes(preferred)) preferred = null;
    eligible.sort((a, b) => Number(b === preferred) - Number(a === preferred) || a.distance - b.distance);
    const selected = eligible.slice(0, mobile.matches || (eligible[0] && eligible[0].group) ? 1 : 2);
    if (selected[1] && selected[1].group) selected.pop();
    for (const unit of units) if (!selected.includes(unit)) unit.stop();
    for (const unit of selected) unit.start();
  }
  const viewer = document.createElement("dialog");
  viewer.className = "figure-viewer";
  viewer.setAttribute("aria-label", "Full-size figure");
  const bar = document.createElement("div"),
    pane = document.createElement("div"),
    full = new Image();
  bar.className = "viewer-tools";
  pane.className = "viewer-pane";
  pane.append(full);
  viewer.append(bar, pane);
  document.body.append(viewer);
  function toggleZoom() {
    const large = pane.classList.toggle("is-large");
    label(zoom, large ? "fit" : "zoom", large ? "Fit to screen" : "Enlarge figure");
    pane.scrollTo(0, 0);
  }
  const zoom = control(bar, "zoom", "Enlarge figure", toggleZoom);
  const close = control(bar, "close", "Close figure", () => viewer.close());
  full.addEventListener("click", toggleZoom);
  pane.addEventListener("click", (e) => {
    if (e.target === pane) viewer.close();
  });
  viewer.addEventListener("close", () => {
    full.removeAttribute("src");
    schedule();
  });
  if (viewer.showModal)
    for (const img of root.querySelectorAll("img")) {
      if (img.closest("[data-figure-crops]")) continue;
      const link = img.closest("a");
      if (link && link.pathname !== new URL(img.src).pathname) continue;
      const trigger = link || img;
      img.setAttribute("data-expand", "");
      if (!link) {
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "Enlarge: " + img.alt);
      }
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        full.src = img.currentSrc || img.src;
        full.alt = img.alt;
        full.style.setProperty("--full", Math.max(img.naturalWidth, img.clientWidth * 2) + "px");
        pane.classList.remove("is-large");
        label(zoom, "zoom", "Enlarge figure");
        viewer.showModal();
        pane.scrollTo(0, 0);
        close.focus();
        refresh();
      });
      trigger.addEventListener("keydown", (e) => {
        if (e.key === " " || (!link && e.key === "Enter")) {
          e.preventDefault();
          trigger.click();
        }
      });
    }
  function captionFor(element) {
    const wrapper = element.closest(".project-motion-wrap");
    const caption = wrapper && wrapper.querySelector(".caption");
    return caption && caption.textContent.trim();
  }
  function register(target, videos, group) {
    const box = document.createElement("div");
    box.className = "film-tools";
    const name = group ? target.dataset.comparison : captionFor(target) || videos[0].getAttribute("aria-label") || "video";
    if (group) {
      box.classList.add("comparison-tools");
      const text = document.createElement("span");
      text.textContent = "Compare flights";
      box.append(text);
      target.before(box);
    } else {
      const frame = document.createElement("div");
      frame.className = "film-frame";
      target.before(frame);
      frame.append(target, box);
    }
    let active = false,
      epoch = 0;
    const unit = { target, group, paused: false, stop, start };
    function request(restart = false) {
      if (restart) {
        stop();
        for (const v of videos) v.currentTime = 0;
      }
      // A control can enter the viewport before its video, especially on phones.
      const r = target.getBoundingClientRect();
      if (Math.min(innerHeight, r.bottom) - Math.max(72, r.top) < Math.min(r.height, innerHeight - 72) * 0.4) {
        const top = group ? box.getBoundingClientRect().top : r.top;
        window.scrollBy({ top: top - 86, behavior: "instant" });
      }
      preferred = unit;
      unit.paused = false;
      refresh();
    }
    const button = control(box, "play", "Play " + name, () => {
      if (active) {
        unit.paused = true;
        preferred = null;
        refresh();
      } else request();
    });
    control(box, "restart", "Replay " + name, () => request(true));
    function stop() {
      if (!active) return;
      active = false;
      epoch++;
      for (const v of videos) v.pause();
      label(button, "play", "Play " + name);
    }
    function start() {
      if (active) return;
      active = true;
      const generation = ++epoch;
      label(button, "pause", "Pause " + name);
      if (group && videos.some((v) => !v.ended && v.readyState < 3)) {
        for (const v of videos)
          if (v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
        return;
      }
      for (const v of videos) {
        if (group && v.ended) continue;
        v.play().catch(() => {
          if (generation !== epoch) return;
          unit.paused = true;
          stop();
        });
      }
    }
    for (const v of videos) {
      v.controls = false;
      v.muted = true;
      if (!v.hasAttribute("aria-label")) v.setAttribute("aria-label", captionFor(v.parentElement) || name);
      if (!group) continue;
      v.loop = false;
      v.addEventListener("canplay", () => {
        if (active && videos.every((t) => t.ended || (t.readyState >= 3 && t.paused))) {
          active = false;
          start();
        }
      });
      v.addEventListener("ended", () => {
        if (active && videos.every((t) => t.ended)) {
          stop();
          for (const t of videos) t.currentTime = 0;
          schedule();
        }
      });
    }
    if (group) {
      // The longest recording sets the timeline. Keep shorter flights on their final frame.
      videos[0].addEventListener("timeupdate", () => {
        if (!active || videos[0].paused) return;
        for (const t of videos.slice(1))
          if (!t.ended && !t.seeking && Math.abs(t.currentTime - videos[0].currentTime) > 0.14 && videos[0].currentTime < t.duration)
            t.currentTime = videos[0].currentTime;
      });
    }
    units.push(unit);
  }
  for (const group of root.querySelectorAll("[data-comparison]")) register(group, [...group.querySelectorAll("video")], true);
  for (const video of root.querySelectorAll("video.project-motion")) if (!video.closest("[data-comparison]")) register(video, [video], false);
  if (!units.length) return;
  for (const event of ["resize", "scroll", "pageshow"]) addEventListener(event, schedule, { passive: true });
  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("toggle", schedule, true);
  reduced.addEventListener("change", () => {
    preferred = null;
    refresh();
  });
  if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(schedule, { threshold: [0, 0.4, 0.6, 1] });
    for (const unit of units) watcher.observe(unit.target);
  }
  refresh();
})();
