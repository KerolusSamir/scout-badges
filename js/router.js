/* Minimal hash router: "#booklet" shows the booklet, anything else shows the intro. */

const VIEWS = ["intro", "booklet"];

function currentView() {
  const name = location.hash.slice(1);
  return VIEWS.includes(name) ? name : "intro";
}

function showCurrentView() {
  document.body.dataset.view = currentView();
  window.scrollTo(0, 0);
}

function initRouter() {
  window.addEventListener("hashchange", showCurrentView);
  showCurrentView();
}
