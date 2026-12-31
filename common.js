const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const root = document.documentElement;

const link = (s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`;

// small stroke icons for social links (fallback: link icon)
const ICON_PATHS = {
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  email: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
};
const icon = (name, size = 15) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ICON_PATHS.link}</svg>`;

const hasUrl = (u) => !!u && u !== "#";
const techIcon = (name) => ["network", "database"].includes(name)
  ? icon(name, 28)
  : `<img src="logos/${esc(name)}.svg" width="28" height="28" alt="">`;

// project screenshot on top of its card (nothing if there is no image or the file is missing)
const shot = (p) => (p.image
  ? `<span class="shot"><img src="${esc(p.image)}" alt="Tampilan ${esc(p.name)}" width="1600" height="900" loading="lazy" onerror="this.parentElement.remove()"></span>` : "");

document.title = `${DATA.name} — Portfolio`;

// ---------- Top bar + page tabs ----------
{
  const [who, sign] = DATA.brand.split(/(?=:)/); // "root@raya" + ":~#"
  $("#brandName").innerHTML = `${esc(who)}<span class="muted">${esc(sign || "")}</span>`;
}

// clock in the owner's timezone
(function clock() {
  const fmt = new Intl.DateTimeFormat("id-ID", { timeZone: DATA.timezone, hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
  const tick = () => { $("#clock").textContent = fmt.format(new Date()).replace(".", ":"); };
  tick(); setInterval(tick, 10000);
})();

// light / dark switch
(function theme() {
  const btn = $("#themeBtn");
  const isDark = () => root.dataset.theme === "dark";
  const sync = () => {
    btn.setAttribute("aria-pressed", isDark());
    $('meta[name="theme-color"]').content = isDark() ? "#0f0f11" : "#fcfcfc"; // phone status bar
  };
  sync();
  btn.addEventListener("click", () => {
    if (isDark()) delete root.dataset.theme; else root.dataset.theme = "dark";
    sync();
    try { localStorage.setItem("theme", isDark() ? "dark" : "light"); } catch (e) {}
  });
})();

// ---------- Tabs: Beranda / Projects / Kontak (header stays, only the panel swaps) ----------
(function tabs() {
  const NAMES = ["beranda", "projects", "kontak"];
  const bar = $("#tabs");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const panel = (name) => document.querySelector(`.panel[data-panel="${name}"]`);
  const phone = matchMedia("(max-width: 640px)");
  let current = null, token = 0;
  // tapping the tab you are already on goes back to the top
  bar.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (a && phone.matches && a.dataset.tab === current) { e.preventDefault(); scrollTo({ top: 0, behavior: still ? "instant" : "smooth" }); }
  });

  function mark(name) {
    bar.querySelectorAll("a").forEach((a) => {
      a.classList.toggle("active", a.dataset.tab === name);
      if (a.dataset.tab === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("#seg").style.setProperty("--i", NAMES.indexOf(name)); // slides the underline
  }
  function swap(from, to) {
    document.querySelectorAll(".panel").forEach((p) => (p.hidden = p !== to));
    if (phone.matches) {
      // the menu sits at the bottom there, so always bring the new panel into view
      if (from || current !== "beranda") scrollTo({ top: current === "beranda" ? 0 : to.offsetTop, behavior: "instant" });
      return;
    }
    // if the visitor already scrolled past the header, land at the top of the new panel
    const top = to.offsetTop - bar.offsetHeight;
    if (from && scrollY > top) scrollTo({ top, behavior: "instant" });
  }

  // slide out toward one side, slide the new panel in from the other (direction follows tab order)
  async function show(name) {
    if (name === current) return;
    const from = current && panel(current), to = panel(name);
    const dir = current ? Math.sign(NAMES.indexOf(name) - NAMES.indexOf(current)) : 0;
    current = name;
    mark(name);
    const my = ++token;
    if (!from || still) return swap(from, to);

    const out = from.animate(
      [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-dir * 28}px)` }],
      { duration: 90, easing: "ease-in", fill: "forwards" }
    );
    // don't rely on .finished alone: it can stall when the page isn't painting
    await Promise.race([out.finished.catch(() => {}), new Promise((r) => setTimeout(r, 110))]);
    out.cancel();
    if (my !== token) return; // another tab was clicked meanwhile
    swap(from, to);
    to.animate(
      [{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: "none" }],
      { duration: 240, easing: "cubic-bezier(.2, .7, .2, 1)" }
    );
  }

  async function route() {
    const name = location.hash.slice(1);
    if (name === "homelab") {
      await show("beranda");
      if (location.hash === "#homelab") {
        $("#experience").focus({ preventScroll: true });
        $("#experience").scrollIntoView();
      }
    } else if (!name || NAMES.includes(name)) {
      await show(name || "beranda");
    } else if (!current) show("beranda");
  }
  addEventListener("hashchange", route);
  addEventListener("load", route);
  route();
})();

// ---------- Profile header (shared by every page) ----------
$("#avatar").innerHTML = DATA.avatar
  ? `<img src="${esc(DATA.avatar)}" alt="${esc(DATA.name)}">`
  : `<span>${esc(DATA.initials)}</span>`;
$("#heroName").textContent = DATA.name;
$("#heroRole").textContent = DATA.role;
$("#heroLocation").textContent = DATA.location;
if (!DATA.location) $(".hero__role .dot-sep").hidden = true; // no dangling dot without a location

if (DATA.status) { $("#heroStatus").textContent = DATA.status; $("#heroStatus").hidden = false; }

// ---------- Cover: a dot grid that spells the name ----------
(function dotCover() {
  const cv = $("#coverBin"), ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -999, y: -999 };
  let w, h, gap, dots = [], last = 0;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.offsetWidth; h = cv.offsetHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    gap = w < 520 ? 4 : 6;
    // draw the word big and off-screen, then light up the dots it covers
    const mask = document.createElement("canvas");
    mask.width = w; mask.height = h;
    const m = mask.getContext("2d", { willReadFrequently: true });
    const name = DATA.name.split(" ").slice(-2).join(" ").toLowerCase();
    const lines = w < 520 ? name.split(" ") : [name]; // phones: one word per line
    const longest = lines.reduce((a, b) => (b.length > a.length ? b : a));
    const font = (px) => `700 ${px}px "Space Grotesk", sans-serif`;
    m.font = font(100);
    m.font = font(Math.min(w < 520 ? 74 : 125, (w * 0.88 / m.measureText(longest).width) * 100));
    m.textAlign = lines.length > 1 ? "left" : "center"; m.textBaseline = "middle";
    lines.forEach((l, i) => m.fillText(l, lines.length > 1 ? 16 : w / 2, lines.length > 1 ? 36 + i * 60 : h * 0.4));
    const px = m.getImageData(0, 0, w, h).data;
    dots = [];
    for (let y = 3; y < h; y += gap)
      for (let x = 3; x < w; x += gap)
        dots.push({ x, y, lit: px[(y * w + x) * 4 + 3] > 110, phase: Math.random() * 6.28 });
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      const near = Math.max(0, 1 - Math.hypot(d.x - mouse.x, d.y - mouse.y) / 90);
      const wave = 0.5 + 0.5 * Math.sin(t * 0.0015 + d.phase);
      ctx.fillStyle = d.lit && near > 0.15 ? "#60a5fa" : "#fff";
      ctx.globalAlpha = d.lit ? 0.8 + 0.2 * wave : 0.07 + 0.07 * wave + near * 0.3;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.lit ? gap * 0.36 : 1, 0, 6.283);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) { if (t - last > 50) { draw(t); last = t; } requestAnimationFrame(loop); }
  addEventListener("resize", () => { resize(); draw(0); });
  cv.parentElement.addEventListener("pointermove", (e) => {
    const r = cv.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (still) draw(0);
  });
  cv.parentElement.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; if (still) draw(0); });
  resize(); draw(0);
  document.fonts?.load('700 100px "Space Grotesk"').then(() => { resize(); draw(0); }).catch(() => {});
  if (!still) requestAnimationFrame(loop);
})();

// ---------- Footer ----------
$("#copy").textContent = `© ${new Date().getFullYear()} ${DATA.name}`;
$("#footLinks").innerHTML = DATA.socials.map(link).join('<span class="muted"> · </span>');

// ---------- Background: a circuit board on both sides of the column ----------
// Traces are routed on a grid and never cross: each one walks until it hits something.
(function network() {
  if (DATA.background !== "jaringan") return;
  const svg = $("#bg"), COLUMN = 840, G = 16; // G = grid cell in px
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]; // 0 = away from the column
  let drawnFor = "";

  function draw() {
    const w = root.clientWidth, h = innerHeight, side = (w - COLUMN) / 2;
    if (drawnFor === `${w}x${h}`) return;
    drawnFor = `${w}x${h}`;
    if (side < 60) { svg.innerHTML = ""; return; } // no room next to the column
    let seed = 2026; // fixed seed: same board on every visit
    const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
    const int = (a, b) => Math.floor(rnd(a, b + 1));
    const shuffle = (list) => list.map((v) => [rnd(0, 1), v]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
    let traces = "", pulses = "", marks = "";

    for (const dir of [-1, 1]) {
      const cols = Math.ceil(side / G) + 1, rows = Math.ceil(h / G) + 1;
      const X = (c) => Math.round(w / 2 + dir * (COLUMN / 2 + c * G)), Y = (r) => r * G + 8;
      const used = new Set(), key = (c, r) => `${c},${r}`;
      const inside = (c, r) => c >= 0 && c <= cols && r >= 0 && r <= rows;
      const paths = [];

      // keep straight for a few cells, then turn 45 degrees; never turn more than 90 from `heading`
      function walk(c, r, heading, maxLen, branch) {
        const cells = [[c, r]];
        const mine = new Set([key(c, r)]);
        let d = heading, run = int(2, 6);
        const free = (nd) => {
          const turn = Math.min((nd - heading + 8) % 8, (heading - nd + 8) % 8);
          const [dx, dy] = DIRS[nd], a = key(c + dx, r + dy);
          if (turn > 2 || !inside(c + dx, r + dy) || used.has(a) || mine.has(a)) return false;
          // a diagonal step must not slip through another trace
          return !(dx && dy && (used.has(key(c + dx, r)) && used.has(key(c, r + dy))));
        };
        while (cells.length < maxLen) {
          const turns = rnd(0, 1) > 0.5 ? [1, 7] : [7, 1];
          const order = run > 0 ? [0, ...turns] : [...turns, 0];
          const t = order.find((x) => free((d + x) % 8));
          if (t === undefined) break;
          if (t) run = int(2, 7);
          d = (d + t) % 8; run--;
          c += DIRS[d][0]; r += DIRS[d][1];
          cells.push([c, r]); mine.add(key(c, r));
          if (c === 0 || c === cols) break; // reached the column or the screen edge
        }
        if (cells.length < 4) return;
        mine.forEach((k) => used.add(k));
        paths.push({ cells, branch });
      }

      // chips first, so the traces route around them
      const pins = [];
      if (cols >= 15) for (let top = int(5, 9); top < rows - 8; top += int(19, 24)) {
        const cw = int(4, 5), ch = int(5, 7), left = int(6, cols - cw - 5);
        for (let r = top - 1; r <= top + ch; r++) for (let c = left; c <= left + cw; c++) used.add(key(c, r));
        const x = Math.min(X(left), X(left + cw));
        marks += `<rect class="chip-body" x="${x + 6}" y="${Y(top) - 8}" width="${cw * G - 12}" height="${(ch - 1) * G + 16}" rx="5"/>`
          + `<circle class="pin1" cx="${x + 17}" cy="${Y(top) + 3}" r="2.5"/>`;
        for (let r = top; r < top + ch; r++) pins.push([left, r, 4], [left + cw, r, 0]);
      }
      pins.forEach(([c, r]) => used.delete(key(c, r)));
      pins.forEach(([c, r]) => {
        used.add(key(c, r));
        // the little leg between chip and grid
        const inner = pins.some(([pc, pr, pd]) => pc === c && pr === r && pd === 4) ? 1 : -1;
        traces += `<path class="trace" d="M${X(c)} ${Y(r)}h${dir * inner * 6}"/>`;
      });
      shuffle(pins).forEach(([c, r, d]) => walk(c, r, d, int(8, 34)));

      // traces leaving the column
      const starts = [];
      for (let r = 1; r < rows; r++) if (!used.has(key(0, r)) && rnd(0, 1) > 0.42) starts.push(r);
      shuffle(starts).forEach((r) => walk(0, r, 0, int(8, 40)));

      // branches that split off existing traces
      shuffle(paths.slice()).slice(0, Math.ceil(paths.length * 0.6)).forEach((p) => {
        if (p.cells.length < 8) return;
        const k = int(2, p.cells.length - 3), [c, r] = p.cells[k], [pc, pr] = p.cells[k - 1];
        const d = DIRS.findIndex(([x, y]) => x === c - pc && y === r - pr);
        walk(c, r, (d + (rnd(0, 1) > 0.5 ? 1 : 7)) % 8, int(5, 16), true);
      });

      // to SVG
      let lit = 0;
      shuffle(paths).forEach(({ cells, branch }) => {
        const corners = cells.filter(([c, r], i) => {
          const a = cells[i - 1], b = cells[i + 1];
          return !a || !b || c - a[0] !== b[0] - c || r - a[1] !== b[1] - r;
        });
        const d = "M" + corners.map(([c, r]) => `${X(c)} ${Y(r)}`).join("L");
        traces += `<path class="trace" d="${d}"/>`;
        const [sc, sr] = cells[0], [ec, er] = cells[cells.length - 1];
        if (branch) marks += `<circle class="joint" cx="${X(sc)}" cy="${Y(sr)}" r="2.5"/>`;
        if (ec > 0 && ec < cols) marks += `<circle class="${rnd(0, 1) > 0.7 ? "joint" : ""}" cx="${X(ec)}" cy="${Y(er)}" r="3.5"/>`;
        if (cells.length > 8 && lit < 9) {
          lit++;
          pulses += `<path class="pulse${rnd(0, 1) > 0.5 ? " pulse--back" : ""}" pathLength="100" d="${d}" style="--dur:${(4 + cells.length * 0.2 + rnd(0, 3)).toFixed(1)}s;--delay:-${rnd(0, 9).toFixed(1)}s"/>`;
        }
      });
    }
    svg.innerHTML = traces + pulses + marks;
  }

  let timer;
  addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(draw, 120); });
  draw();
})();
