"use strict";
const controls = document.querySelector(".publication-filters");
if (controls) {
  controls.hidden = false;
  const buttons = [...controls.querySelectorAll("button")];
  const papers = [...document.querySelectorAll(".paper")];
  function filter(value) {
    let count = 0;
    for (const paper of papers) {
      paper.hidden = value !== "all" && paper.dataset.group !== value;
      if (!paper.hidden) count++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === value));
    document.querySelector("#filter-status").textContent = `${count} publications shown.`;
  }
  buttons.forEach(button => button.addEventListener("click", () => filter(button.dataset.filter)));
  function revealHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.classList.contains("paper") && target.hidden) {
      filter("all");
      target.scrollIntoView({block: "start"});
    }
  }
  window.addEventListener("hashchange", revealHash);
  revealHash();
}
