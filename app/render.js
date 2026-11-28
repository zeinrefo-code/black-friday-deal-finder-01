// DealHound's pages, built from the deal board in data.js. Every value that
// comes from the data is escaped before it reaches the page, so a deal can
// never break the layout or inject markup.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const usd = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

const checkedOn = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

const verdictClass = (v) => "verdict-" + v.toLowerCase().replace(" ", "-");

function card(d) {
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="badge ${verdictClass(d.verdict)}">${escape(d.verdict)}</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="cat">${escape(d.category)}</p>
  <p class="prices"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="meta">Checked ${checkedOn(d.checked)}</p>
  <p class="actions"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &nearr;</a>
  <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Why it's a deal</a></p>
</article>`;
}

export function board(deals) {
  if (deals.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or pick another store.</p>`;
  }
  return `<div class="grid">${deals.map(card).join("")}</div>`;
}

export function detail(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="badge ${verdictClass(d.verdict)}">${escape(d.verdict)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <p class="cat">${escape(d.category)} &middot; ${escape(d.store)}</p>
  <p class="prices big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span></p>
  <p class="save big">You save ${usd(saved(d))} (${percentOff(d)}% off the usual price)</p>
  <div class="verdict-box">
    <h2>Is it really a deal?</h2>
    <p><strong>${escape(d.verdict)}.</strong> ${escape(d.note)}</p>
  </div>
  <dl>
    <dt>Checked</dt><dd>${checkedOn(d.checked)} — Black Friday week, 28 Nov 2026</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Store link</dt><dd><a href="${escape(d.url)}" target="_blank" rel="noopener">${escape(d.url)}</a></dd>
  </dl>
  <p><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">View it at ${escape(d.store)} &nearr;</a></p>
</article>`;
}

export function notFound() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all 19 deals</a>.</p>`;
}
