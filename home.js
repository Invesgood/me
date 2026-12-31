
// ---------- Hero: bio + links (name/avatar are filled by common.js) ----------
$("#heroBio").textContent = DATA.bio;
$("#heroLinks").innerHTML = `
  <details class="cv" id="cv">
    <summary>${icon("download", 17)} Unduh CV <span aria-hidden="true">⌄</span></summary>
    <div class="cv__files">${DATA.cv.map(cv =>
      `<a href="${esc(cv.file)}" download>${esc(cv.label)} ${icon("download")}</a>`).join("")}</div>
  </details>` + DATA.socials.map(s =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${icon(s.label.toLowerCase())}<span>${esc(s.label)}</span></a>`).join("");

const cvMenu = $("#cv");
document.addEventListener("click", e => {
  if (!cvMenu.contains(e.target) || e.target.closest("#cv a")) cvMenu.open = false;
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && cvMenu.open) {
    cvMenu.open = false;
    cvMenu.querySelector("summary").focus();
  }
});

(function beranda() {
  const ed = DATA.education, course = DATA.training;
  $("#eduBox").innerHTML = `
    <p class="edu__deg">${esc(ed.degree)}</p>
    <p class="edu__meta muted">${esc(ed.school)} · ${esc(ed.period)}</p>
    <p class="section__sub">${esc(ed.note)}</p>
    <p class="edu__deg course">Kursus ${esc(course.title)}</p>
    <p class="edu__meta muted">${esc(course.provider)} · ${esc(course.date)}</p>`;

  const copy = $("#copyEmail");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(DATA.email);
      copy.textContent = "Email tersalin";
    } catch {
      copy.textContent = DATA.email;
      const range = document.createRange();
      range.selectNodeContents(copy);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
  });
  $("#ctaMail").href = `mailto:${DATA.email}`;
  $("#skillList").innerHTML = DATA.skills.map(([logo, group, skills]) =>
    `<li><span class="skill-icon">${techIcon(logo)}</span><div><strong>${esc(group)}</strong><p class="muted">${esc(skills)}</p></div></li>`).join("");
})();

// ---------- Contact list  ----------
$("#contactList").innerHTML = DATA.socials.map((s) => `
  <a class="contact-item" href="${esc(s.url)}" target="_blank" rel="noopener">
    ${icon(s.label.toLowerCase(), 18)}
    <span class="contact-item__label">${esc(s.label)}</span>
    <span class="contact-item__val">${esc(s.url.replace(/^mailto:|^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</span>
    <span class="contact-item__arrow" aria-hidden="true">↗</span>
  </a>`).join("");
