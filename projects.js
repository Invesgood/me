function projectCard(p) {
  return `<article class="card">
    ${shot(p)}
    <div class="card__top muted">
      <span>${esc(p.category)}</span><span>${esc(p.year || "")}</span>
    </div>
    <h3 class="card__name">${esc(p.name)}</h3>
    <p class="card__desc">${esc(p.desc)}</p>
    <div class="chips">${p.stack.split(" · ").map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    ${p.points?.length ? `<details class="implementation">
      <summary>Detail implementasi</summary>
      <ul class="xp__points">${p.points.map(point => `<li>${esc(point)}</li>`).join("")}</ul>
    </details>` : ""}
    ${hasUrl(p.url) ? `<a class="card__open" href="${esc(p.url)}">Buka proyek ↗</a>` : ""}
  </article>`;
}

$("#featuredCards").innerHTML = DATA.projects.slice(0, 2).map(projectCard).join("");

// ---------- Projects page: filter + search over DATA.projects ----------
(function projectsPage() {
  let filter = "all", query = "";
  $("#projCount").textContent = `${DATA.projects.length} proyek pribadi di bidang infrastruktur dan basis data.`;

  $("#toolbar").hidden = DATA.projects.length < 4; // filter + search only help once the list is long

  function render() {
    const q = query.trim().toLowerCase();
    const list = DATA.projects.filter((p) =>
      (filter === "all" || p.status === filter) &&
      (!q || `${p.name} ${p.category || ""} ${p.desc} ${p.stack}`.toLowerCase().includes(q)));

    $("#cards").innerHTML = list.map(projectCard).join("");
    $("#empty").hidden = list.length > 0;
  }

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filter = b.dataset.filter;
    document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    render();
  });
  $("#search").addEventListener("input", (e) => { query = e.target.value; render(); });
  render();
})();
