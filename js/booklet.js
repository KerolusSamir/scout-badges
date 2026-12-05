/* Renders the booklet: group navigation, then one section per badge group.
   Each badge is a tile; tapping it opens a <dialog> with its levels and requirements. */

const hasRequirements = (badge) => Object.keys(badge.levels).length > 0;

function renderPatch(badge) {
  return badge.image
    ? `<img class="patch patch--image" src="${badge.image}" alt="">`
    : `<span class="patch patch--emoji">${badge.icon}</span>`;
}

function renderTab(levelName, index) {
  return `<button class="badge__tab${index === 0 ? " is-active" : ""}" data-level="${index}">${levelName}</button>`;
}

function renderLevel([levelName, requirements], index) {
  const items = requirements.map((text) => `<li>${text}</li>`).join("");
  return `<div class="badge__level-title">${levelName}</div><ul class="badge__list${index === 0 ? " is-active" : ""}">${items}</ul>`;
}

function renderDetails(badge) {
  if (!hasRequirements(badge)) return `<p class="badge__pending">المتطلبات قيد الإعداد.</p>`;
  const levels = Object.entries(badge.levels);
  return `<div class="badge__tabs">${levels.map(([name], i) => renderTab(name, i)).join("")}</div>
    ${levels.map(renderLevel).join("")}`;
}

function renderBadge(badge) {
  const ready = hasRequirements(badge);
  const meta = ready ? `${Object.keys(badge.levels).length} مستويات` : "قريبًا";
  return `<article class="badge${ready ? "" : " badge--pending"}" id="badge-${badge.id}" style="--badge-color:${badge.color}">
    <button class="badge__tile" aria-haspopup="dialog">
      ${renderPatch(badge)}
      <span class="badge__name">${badge.name}</span>
      <span class="badge__meta">${meta}</span>
    </button>
    <dialog class="badge-dialog" aria-label="شارة ${badge.name}">
      <div class="badge-dialog__panel">
        <button class="badge-dialog__close" aria-label="إغلاق">✕</button>
        ${renderPatch(badge)}
        <h3 class="badge-dialog__title">شارة ${badge.name}</h3>
        ${renderDetails(badge)}
      </div>
    </dialog>
  </article>`;
}

function renderGroup(group) {
  const badges = BADGES.filter((badge) => badge.group === group.id);
  return `<section class="group" id="group-${group.id}" style="--group-color:${group.color}">
    <header class="group__header">
      <span class="group__months">${group.fromMonth}–${group.toMonth}</span>
      <div>
        <h2 class="group__title">${group.name}</h2>
        <p class="group__meta"><span>${monthNames(group)}</span><span>${badges.length} شارات</span></p>
      </div>
    </header>
    <div class="group__badges">${badges.map(renderBadge).join("")}</div>
  </section>`;
}

function renderNavItem(group) {
  return `<button class="badge-nav__item" style="--group-color:${group.color}" data-target="group-${group.id}"><span class="badge-nav__dot"></span>${group.short}</button>`;
}

function selectLevel(tab) {
  const dialog = tab.closest("dialog");
  dialog.querySelectorAll(".badge__tab").forEach((t) => t.classList.toggle("is-active", t === tab));
  dialog.querySelectorAll(".badge__list").forEach((list, i) => list.classList.toggle("is-active", i === Number(tab.dataset.level)));
}

function initBooklet() {
  const nav = document.getElementById("badge-nav");
  const groups = document.getElementById("groups");
  nav.innerHTML = GROUPS.map(renderNavItem).join("");
  groups.innerHTML = GROUPS.map(renderGroup).join("");

  nav.addEventListener("click", (event) => {
    const item = event.target.closest("[data-target]");
    if (item) document.getElementById(item.dataset.target).scrollIntoView({ behavior: "smooth" });
  });

  groups.addEventListener("click", (event) => {
    const { target } = event;
    if (target.matches("dialog")) return target.close();                       // click on the backdrop
    if (target.closest(".badge-dialog__close")) return target.closest("dialog").close();
    const tab = target.closest(".badge__tab");
    if (tab) return selectLevel(tab);
    const tile = target.closest(".badge__tile");
    if (tile) tile.closest(".badge").querySelector("dialog").showModal();
  });
}
