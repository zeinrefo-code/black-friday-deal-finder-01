// DealHound's router and filters. Two routes: #/ is the board with search,
// category chips, store and discount filters and sorting; #/deal/<id> is one
// deal's full page. Filters re-render the board in place; the count line
// always says how many of the 19 deals are showing. window.__shotReady is
// false while a page renders and true once it is on screen, so a screenshot
// script knows when to capture.

import { deals, stores, categories } from "./data.js";
import { board, detail, notFound, percentOff, saved } from "./render.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count");

const state = { query: "", category: "All", store: "All", minOff: 0, sort: "discount" };

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (q && !`${d.title} ${d.store} ${d.category} ${d.verdict}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === "discount") shown.sort((a, b) => percentOff(b) - percentOff(a));
  else if (state.sort === "saved") shown.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price-low") shown.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-high") shown.sort((a, b) => b.price - a.price);
  return shown;
}

function renderBoard() {
  const shown = applyFilters();
  app.innerHTML = board(shown);
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals — sorted by ${
    state.sort === "discount" ? "biggest discount" :
    state.sort === "saved" ? "most dollars saved" :
    state.sort === "price-low" ? "lowest price" : "highest price"
  }.`;
  document.title = "DealHound — Black Friday 2026 deal finder";
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  document.getElementById("filters").style.display = match ? "none" : "";
  countLine.style.display = match ? "none" : "";
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? detail(found) : notFound();
  } else {
    renderBoard();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function buildChips() {
  const wrap = document.getElementById("chips");
  ["All", ...categories].forEach((c) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (c === "All" ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => {
      state.category = c;
      wrap.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x === b));
      renderBoard();
    });
    wrap.appendChild(b);
  });
}

function wire() {
  document.getElementById("search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderBoard();
  });
  const storeSel = document.getElementById("store");
  stores.forEach((s) => {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSel.appendChild(o);
  });
  storeSel.addEventListener("change", (e) => {
    state.store = e.target.value;
    renderBoard();
  });
  document.getElementById("minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    renderBoard();
  });
  document.getElementById("sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderBoard();
  });
}

buildChips();
wire();
window.addEventListener("hashchange", render);
render();
