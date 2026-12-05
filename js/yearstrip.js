/* Year strip: 12 month cells coloured by group, with a marker for today.
   Used on the intro and on the booklet: put <div data-year-strip></div> wherever it is needed. */

function renderYearStrip() {
  const cells = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const group = GROUPS.find((g) => month >= g.fromMonth && month <= g.toMonth);
    return `<span style="--group-color:${group ? group.color : "var(--line)"}">${month}</span>`;
  }).join("");
  const legend = GROUPS.map((g) => `<span style="--group-color:${g.color}">${g.short}</span>`).join("");
  return `<div class="year-strip" role="img" aria-label="شهور السنة موزعة على مواسم الشارات">
    <div class="year-strip__track">
      <div class="year-strip__bar">${cells}</div>
      <div class="year-strip__marker"><span>اليوم</span></div>
    </div>
    <div class="year-strip__legend">${legend}</div>
  </div>`;
}

/** Position of "now" inside the year, from 0 to 1, aligned with the month cells. */
function yearPosition(now) {
  const month = now.getMonth();
  const daysInMonth = new Date(now.getFullYear(), month + 1, 0).getDate();
  return (month + (now.getDate() - 1 + now.getHours() / 24) / daysInMonth) / 12;
}

function updateYearStrips(now) {
  const right = `${(yearPosition(now) * 100).toFixed(2)}%`;
  document.querySelectorAll(".year-strip__marker").forEach((marker) => { marker.style.right = right; });
}

function mountYearStrips() {
  document.querySelectorAll("[data-year-strip]").forEach((el) => { el.innerHTML = renderYearStrip(); });
}
