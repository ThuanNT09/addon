(() => {
const {addons, cats, discord} = MCN, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const page = document.body.dataset.page, qs = new URLSearchParams(location.search);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const hue = s => [...s].reduce((a, c) => a + c.charCodeAt(0) * 7, 0) % 360;
const isNew = a => (Date.now() - new Date(a.date)) / 864e5 < 45, by = a => addons.find(x => x.id === a);
const art = a => a.cover ? `<img src="${a.cover}" alt="${esc(a.name)} cover" loading="lazy">` : `<div class="ph" style="--h:${hue(a.id)}" role="img" aria-label="${esc(a.name)}"><i class="bi ${cats[a.category].icon}"></i></div>`;
const card = (a, i = 0) => `<a class="card" href="addon.html?id=${a.id}" data-r style="--i:${i}">
  ${a.featured ? '<span class="badge">Featured</span>' : isNew(a) ? '<span class="badge new">New</span>' : ""}
  <div class="im" ${a.cover ? `style="--bgi:url('${a.cover}')"` : ""}>${art(a)}</div><div class="bd"><div class="meta"><span><i class="bi ${cats[a.category].icon}"></i>${a.category}</span><span>${esc(a.version)}</span></div>
  <h3>${esc(a.name)}</h3><p>${esc(a.summary)}</p><span class="go">View details <i class="bi bi-arrow-right"></i></span></div></a>`;

/* toast */
window.toast = m => { let t = $(".toasts") || document.body.appendChild(Object.assign(document.createElement("div"), {className: "toasts", role: "status"}));
  const e = Object.assign(document.createElement("div"), {className: "toast", textContent: m}); t.append(e); setTimeout(() => { e.classList.add("out"); setTimeout(() => e.remove(), 300); }, 2600); };

/* shell: header + footer */
document.documentElement.classList.add("js");
const nav = [["index.html", "Home"], ["addons.html", "Addons"], ["index.html#categories", "Categories"]];
document.body.insertAdjacentHTML("afterbegin", `<header class="hd" id="hd"><div class="wrap">
 <a class="logo" href="index.html" aria-label="McVorTexX home"><b></b>McVorTexX</a>
 <nav class="nav" id="nav">${nav.map(([h, t]) => `<a href="${h}" ${h.startsWith(page === "home" ? "index" : page === "list" ? "addons" : "#") && !h.includes("#") ? 'class="on"' : ""}>${t}</a>`).join("")}<a href="${discord}" target="_blank" rel="noopener">Discord</a></nav>
 <form class="srch" id="srch" role="search"><button type="button" id="sb" aria-label="Search"><i class="bi bi-search"></i></button><input id="sq" type="search" placeholder="Search addons" aria-label="Search addons"></form>
 <button class="burger" id="bg" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="ft"><div class="wrap"><div><a class="logo" href="index.html"><b></b>McVorTexX</a><p>Free Minecraft Bedrock addons from McVorTexX Studio and partner creators, collected in one place.</p></div>
 <div><h4>Browse</h4><ul><li><a href="addons.html">All addons</a></li>${Object.keys(cats).slice(0, 3).map(c => `<li><a href="addons.html?cat=${c}">${c}</a></li>`).join("")}</ul></div>
 <div><h4>Community</h4><ul><li><a href="${discord}" target="_blank" rel="noopener">Discord</a></li><li><a href="index.html#categories">Categories</a></li></ul></div>
 <small>© ${new Date().getFullYear()} McVorTexX Studio. Not affiliated with Mojang or Microsoft.</small></div></footer>`);
const hd = $("#hd"), onScroll = () => hd.classList.toggle("solid", scrollY > 20); onScroll(); addEventListener("scroll", onScroll, {passive: true});
$("#bg").onclick = e => { const o = document.body.classList.toggle("menu-open"); e.currentTarget.setAttribute("aria-expanded", o); };
$("#sb").onclick = () => { $("#srch").classList.add("open"); $("#sq").focus(); };
$("#srch").onsubmit = e => { e.preventDefault(); const v = $("#sq").value.trim(); if (page === "list" && window.setQ) window.setQ(v); else location.href = "addons.html" + (v ? "?q=" + encodeURIComponent(v) : ""); };
$("#sq").onblur = () => !$("#sq").value && $("#srch").classList.remove("open");

/* scroll reveal */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), {rootMargin: "0px 0px -8% 0px"}) : null;
window.reveal = (r = document) => $$("[data-r]:not(.in)", r).forEach(e => io ? io.observe(e) : e.classList.add("in"));

/* HOME */
if (page === "home") {
  const f = addons.filter(a => a.featured).slice(0, 5), st = addons.slice().sort((a, b) => b.date.localeCompare(a.date));
  const withCover = addons.filter(a => a.cover).slice(0, 3);
  $("#stack").innerHTML = withCover.map(a => `<a href="addon.html?id=${a.id}" aria-label="${esc(a.name)}">${art(a)}</a>`).join("");
  $("#stats").innerHTML = `<div><b>${addons.length}</b><span>Addons</span></div><div><b>${Object.keys(cats).length}</b><span>Categories</span></div><div><b>${new Set(addons.map(a => a.author)).size}</b><span>Creators</span></div>`;
  $("#bento").innerHTML = f.map((a, i) => card(a, i)).join("");
  $("#latest").innerHTML = st.slice(0, 6).map((a, i) => card(a, i)).join("");
  $("#cats").innerHTML = Object.entries(cats).map(([c, v], i) => `<a class="cat" href="addons.html?cat=${c}" data-r style="--i:${i}"><i class="bi ${v.icon}"></i><b>${c}</b><span>${addons.filter(a => a.category === c).length} addons · ${v.text}</span></a>`).join("");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches && matchMedia("(hover:hover)").matches) {
    const s = $("#stack"); $(".hero").addEventListener("pointermove", e => { s.style.setProperty("--mx", (e.clientX / innerWidth - .5).toFixed(2)); s.style.setProperty("--my", (e.clientY / innerHeight - .5).toFixed(2)); });
  }
}

/* LIST */
if (page === "list") {
  const S = {q: qs.get("q") || "", cat: qs.get("cat") || "", ver: "", sort: "new", n: 6}, PER = 6, grid = $("#grid");
  const vers = [...new Set(addons.map(a => a.version))];
  $("#cats").innerHTML = ["", ...Object.keys(cats)].map(c => `<button class="chip" data-c="${c}">${c || "All"}</button>`).join("");
  $("#ver").innerHTML = `<option value="">All versions</option>` + vers.map(v => `<option>${esc(v)}</option>`).join("");
  const run = (animate = true) => {
    const q = S.q.toLowerCase();
    let r = addons.filter(a => (!S.cat || a.category === S.cat) && (!S.ver || a.version === S.ver) && (!q || [a.name, a.summary, a.author, a.category, ...a.tags].join(" ").toLowerCase().includes(q)));
    r.sort((a, b) => S.sort === "az" ? a.name.localeCompare(b.name) : b.date.localeCompare(a.date));
    $$(".chip").forEach(c => c.classList.toggle("on", c.dataset.c === S.cat));
    $("#q").value = S.q; $("#count").textContent = `${r.length} addon${r.length === 1 ? "" : "s"}`;
    grid.innerHTML = r.length ? r.slice(0, S.n).map((a, i) => card(a, i % PER)).join("") : `<div class="empty" style="grid-column:1/-1"><i class="bi bi-search-heart"></i><h3>No addons match</h3><p>Try a different word or clear the filters.</p><button class="btn pri" id="clr">Clear filters</button></div>`;
    if (animate) { grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap"); }
    $("#lm").hidden = r.length <= S.n; reveal(grid);
    const u = new URLSearchParams(); S.q && u.set("q", S.q); S.cat && u.set("cat", S.cat); history.replaceState(null, "", u.size ? "?" + u : location.pathname);
    $("#clr") && ($("#clr").onclick = () => { Object.assign(S, {q: "", cat: "", ver: ""}); $("#ver").value = ""; S.n = PER; run(); });
  };
  window.setQ = v => { S.q = v; S.n = PER; run(); };
  $("#cats").onclick = e => { const b = e.target.closest(".chip"); if (b) { S.cat = b.dataset.c; S.n = PER; run(); } };
  $("#q").oninput = e => { S.q = e.target.value; S.n = PER; run(false); };
  $("#ver").onchange = e => { S.ver = e.target.value; S.n = PER; run(); };
  $("#sort").onchange = e => { S.sort = e.target.value; run(); };
  $("#lm").onclick = () => { S.n += PER; run(false); };
  const side = $("#side"), tog = o => { side.classList.toggle("open", o); };
  $("#fb").onclick = () => tog(true); $("#sx").onclick = () => tog(false);
  grid.innerHTML = Array(6).fill('<div class="sk"></div>').join(""); setTimeout(run, 350, false);
}

/* DETAIL */
if (page === "detail") {
  const a = by(qs.get("id")), box = $("#detail");
  if (!a) { box.innerHTML = `<div class="wrap page-h"><div class="empty"><i class="bi bi-question-circle"></i><h3>Addon not found</h3><p>The link may be old or mistyped.</p><a class="btn pri" href="addons.html">Browse all addons</a></div></div>`; }
  else {
    document.title = `${a.name} – McVorTexX`;
    const shots = [a.cover, ...a.gallery].filter(Boolean), ext = /^https?:/.test(a.download);
    const rel = addons.filter(x => x.id !== a.id).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 3);
    box.innerHTML = `<section class="dp"><div class="wrap"><div class="crumb"><a href="index.html">Home</a>/<a href="addons.html">Addons</a>/<a href="addons.html?cat=${a.category}">${a.category}</a></div>
      <div class="gv" ${shots[0] ? `style="--bgi:url('${shots[0]}')"` : ""}><div class="gm" id="hi" role="button" tabindex="0" aria-label="Open image">${art(a)}</div>${shots.length > 1 ? `<button class="ga gp" aria-label="Previous image"><i class="bi bi-chevron-left"></i></button><button class="ga gn" aria-label="Next image"><i class="bi bi-chevron-right"></i></button><span class="gc" id="gc">1 / ${shots.length}</span>` : ""}</div>
      ${shots.length > 1 ? `<div class="th" id="th">${shots.map((s, i) => `<button data-i="${i}" class="${i ? "" : "on"}" aria-label="Image ${i + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      <div class="dt"><h1>${esc(a.name)}</h1><p class="sub">${esc(a.summary)}</p><div class="meta"><span><i class="bi bi-person"></i>${esc(a.author)}</span><span><i class="bi bi-box"></i>${esc(a.version)}</span><span><i class="bi ${cats[a.category].icon}"></i>${a.category}</span>${a.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div></div></section>
    <section class="sec" style="padding-top:24px"><div class="wrap two"><div style="display:grid;gap:24px">
      <div class="box" data-r><h2>About</h2>${a.description.map(p => `<p>${esc(p)}</p>`).join("")}${a.experimental ? '<div class="warn"><i class="bi bi-exclamation-triangle"></i><span>Turn on the Experimental toggles in your world settings before creating the world.</span></div>' : ""}</div>
            <div class="box" data-r><h2>How to install</h2><ol class="steps"><li>Download the file${ext ? " from the link page (wait a few seconds if asked)" : ""}.</li><li>Open it with Minecraft. It imports by itself.</li><li>Create or edit a world, open Add-ons and activate the packs.</li><li>On iPhone, open the file from Files and choose Minecraft.</li></ol></div></div>
      <aside class="sticky"><div class="box" data-r><a class="btn pri lg dl" href="${a.download}" ${ext ? 'target="_blank" rel="noopener"' : "download"}><i class="bi bi-download"></i>${ext ? "Go to download" : "Download"}</a><button class="btn" id="cp"><i class="bi bi-link-45deg"></i>Copy link</button>
      <dl class="facts"><div><dt>Author</dt><dd>${esc(a.author)}</dd></div><div><dt>Version</dt><dd>${esc(a.version)}</dd></div><div><dt>Category</dt><dd>${a.category}</dd></div><div><dt>Added</dt><dd>${new Date(a.date).toLocaleDateString("en", {year: "numeric", month: "short", day: "numeric"})}</dd></div></dl></div></aside></div></section>
    <div class="dock"><b>${esc(a.name)}</b><a class="btn pri dl" href="${a.download}" ${ext ? 'target="_blank" rel="noopener"' : "download"}><i class="bi bi-download"></i>${ext ? "Get" : "Download"}</a></div>
    <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-h"><h2>Related addons</h2></div><div class="grid">${rel.map((x, i) => card(x, i)).join("")}</div></div></section>
    <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" aria-label="Close"><i class="bi bi-x-lg"></i></button><button class="p" aria-label="Previous"><i class="bi bi-chevron-left"></i></button><img alt=""><button class="n" aria-label="Next"><i class="bi bi-chevron-right"></i></button></div>`;
    const lb = $("#lb"); let k = 0; const show = i => { k = (i + shots.length) % shots.length; $("img", lb).src = shots[k]; };
    const open = i => { if (!a.cover && !shots.length) return; show(i); lb.classList.add("open"); }, close = () => lb.classList.remove("open");
    let cur = 0; const gi = $("#hi img"), go = i => { cur = (i + shots.length) % shots.length; if (!gi) return; gi.style.opacity = 0; setTimeout(() => { gi.src = shots[cur]; gi.style.opacity = 1; }, 150); $(".gv").style.setProperty("--bgi", `url('${shots[cur]}')`); $("#gc") && ($("#gc").textContent = `${cur + 1} / ${shots.length}`); $$("#th button").forEach((t, n) => t.classList.toggle("on", n === cur)); const t = $$("#th button")[cur]; t && t.scrollIntoView({block: "nearest", inline: "center", behavior: "smooth"}); };
    $("#hi").onclick = () => shots.length && open(cur); $("#hi").onkeydown = e => e.key === "Enter" && shots.length && open(cur);
    $(".gp") && ($(".gp").onclick = () => go(cur - 1)); $(".gn") && ($(".gn").onclick = () => go(cur + 1)); $$("#th button").forEach(t => t.onclick = () => go(+t.dataset.i));
    let sx = 0; const gv = $(".gv"); gv.addEventListener("touchstart", e => sx = e.touches[0].clientX, {passive: true}); gv.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 45 && shots.length > 1) go(cur + (d < 0 ? 1 : -1)); });
    $(".x", lb).onclick = close; $(".p", lb).onclick = () => show(k - 1); $(".n", lb).onclick = () => show(k + 1); lb.onclick = e => e.target === lb && close();
    addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; e.key === "Escape" ? close() : e.key === "ArrowLeft" ? show(k - 1) : e.key === "ArrowRight" && show(k + 1); });
    $$(".dl").forEach(b => b.onclick = () => { const h = b.innerHTML; b.classList.add("done"); b.innerHTML = `<i class="bi bi-check2"></i>${ext ? "Opening" : "Started"}`; toast(ext ? "Opening the download page in a new tab" : `Downloading ${a.name}`); setTimeout(() => { b.classList.remove("done"); b.innerHTML = h; }, 2600); });
    $("#cp").onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast("Link copied"); } catch { toast("Copy failed. Copy the address bar instead."); } };
  }
}
reveal();
})();
