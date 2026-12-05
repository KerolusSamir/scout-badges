/* Live countdown: one card per badge group, driven by GROUPS in data/badges.js */

const MS = { second: 1000, minute: 60000, hour: 3600000, day: 86400000 };
const UNITS = [["days", "يوم"], ["hours", "ساعة"], ["minutes", "دقيقة"], ["seconds", "ثانية"]];

/** A running group counts down to its end; any other group counts down to its next start. */
function groupState(group, now) {
  const year = now.getFullYear();
  const start = new Date(year, group.fromMonth - 1, 1);
  const end = new Date(year, group.toMonth, 1);
  if (now >= start && now < end) return { active: true, start, target: end };
  return { active: false, start, target: now < start ? start : new Date(year + 1, group.fromMonth - 1, 1) };
}

function splitDuration(ms) {
  return {
    days: Math.floor(ms / MS.day),
    hours: Math.floor((ms % MS.day) / MS.hour),
    minutes: Math.floor((ms % MS.hour) / MS.minute),
    seconds: Math.floor((ms % MS.minute) / MS.second),
  };
}

function renderCountdownCard(group) {
  const units = UNITS.map(([key, label]) =>
    `<div class="countdown__unit"><span class="countdown__value" data-unit="${key}">0</span><span class="countdown__label">${label}</span></div>`).join("");
  return `<article class="countdown__card" id="countdown-${group.id}" style="--group-color:${group.color}">
    <div class="countdown__top">
      <h3 class="countdown__title">${group.icon} ${group.short}</h3>
      <span class="countdown__status">جارية الآن</span>
    </div>
    <p class="countdown__months">${monthRange(group)}</p>
    <p class="countdown__caption"></p>
    <div class="countdown__timer">${units}</div>
    <div class="countdown__progress"><span></span></div>
    <p class="countdown__percent"></p>
  </article>`;
}

function updateCountdown() {
  const now = new Date();
  GROUPS.forEach((group) => {
    const card = document.getElementById(`countdown-${group.id}`);
    const { active, start, target } = groupState(group, now);
    const time = splitDuration(target - now);
    card.classList.toggle("is-active", active);
    card.querySelector(".countdown__caption").textContent = active ? "تنتهي بعد" : "تبدأ بعد";
    UNITS.forEach(([key]) => {
      card.querySelector(`[data-unit="${key}"]`).textContent = key === "days" ? time.days : pad(time[key]);
    });
    if (active) {
      const percent = Math.round(((now - start) / (target - start)) * 100);
      card.querySelector(".countdown__progress span").style.width = `${percent}%`;
      card.querySelector(".countdown__percent").textContent = `مضى ${percent}% من الموسم`;
    }
  });
  updateYearStrips(now);
}

function initCountdown() {
  document.getElementById("countdown-list").innerHTML = GROUPS.map(renderCountdownCard).join("");
  updateCountdown();
  setInterval(updateCountdown, MS.second);
}
