(() => {
const D = window.PORTFOLIO;
const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const CATS = ["الترفيه","المطاعم","المقاهي","الحلاقة","الأم والطفل","المنتجات الاستهلاكية","العبايات","سرد القصص","مقابلات"];
const PREFIX = {"سرد":7,"ستوري":7,story:7,"مقابلات":8,talk:8,"عبايات":6,abayas:6,entertainment:0,restaurants:1,cafes:2,"mom-baby":4,products:5,"ترفيه":0,"مطاعم":1,"مقاهي":2,"حلاقة":3,"أم-وطفل":4,"ام-وطفل":4,"منتجات":5,ent:0,rest:1,cafe:2,barber:3,mom:4,product:5};
const T = {
  ar: { about:"النبذة", navSel:"أعمالي", navGal:"المعرض", contact:"تواصل", watch:"شاهد أعمالي", heroDemo:"فيديو افتتاحي تجريبي", selected:"الأعمال المختارة", play:"شغّل المقطع", gallery:"معرض الفيديوهات", more:"عرض المزيد", cta:"عندك فكرة تبي تحوّلها لفيديو خلّنا نتكلم", top:"للأعلى", rights:"جميع الحقوق محفوظة لصالح سعود بن فهد", musicOn:"تشغيل الموسيقى", musicOff:"إيقاف الموسيقى", close:"إغلاق ✕",
    pause:"إيقاف الحركة", resume:"تشغيل الحركة", all:"الكل", cats:["الترفيه","المطاعم","المقاهي","الحلاقة","الأم والطفل","المنتجات الاستهلاكية","العبايات","سرد القصص","مقابلات"], of:(a,b)=>`${a} من ${b}`, showing:(a,b)=>`المعروض ${a} من ${b}`, empty:"ما فيه مقاطع في هذا المجال للحين",
    client:"العميل", result:"النتيجة", missing:"الفيديو ما انرفع للحين", error:"تعذّر تشغيل الفيديو تأكد من اسم الملف ومساره وإنه بصيغة MP4", wa:"واتساب", email:"البريد", ig:"إنستغرام", nolink:"لم يُضف الرابط بعد", addlink:l=>`رابط ${l} يُضاف من ملف data.js`,
    prevWork:"العمل السابق", nextWork:"العمل التالي", prevVid:"المقطع السابق", nextVid:"المقطع التالي", filters:"تصفية حسب المجال" },
  en: { about:"About", navSel:"My work", navGal:"Gallery", contact:"Contact", watch:"Watch my work", heroDemo:"Demo intro video", selected:"Selected work", play:"Play video", gallery:"Video gallery", more:"Show more", cta:"Got an idea you want turned into a video? Let's talk.", top:"Back to top", rights:"All rights reserved to Saud bin Fahad", musicOn:"Play music", musicOff:"Stop music", close:"Close ✕",
    pause:"Pause motion", resume:"Play motion", all:"All", cats:["Entertainment","Restaurants","Cafes","Barbershops","Mom & Baby","Consumer Products","Abayas","Storytelling","Interviews"], of:(a,b)=>`${a} of ${b}`, showing:(a,b)=>`Showing ${a} of ${b}`, empty:"No videos in this category yet.",
    client:"Client", result:"Result", missing:"This video has not been uploaded yet.", error:"Couldn't play this video. Check the file name and path, and that it is an MP4.", wa:"WhatsApp", email:"Email", ig:"Instagram", nolink:"Link not added yet", addlink:l=>`Add your ${l} link in data.js`,
    prevWork:"Previous work", nextWork:"Next work", prevVid:"Previous video", nextVid:"Next video", filters:"Filter by category" }
};
let lang = "ar";
try { if (localStorage.getItem("lang") === "en") lang = "en"; } catch {}
const rtl = () => lang === "ar";
/* النص باللغة الحالية، ولو الإنجليزي ناقص يظهر العربي */
const tx = (o, k) => (lang === "en" && o[k + "En"]) || o[k] || "";
const catName = c => { const i = CATS.indexOf(c); return i < 0 ? c : T[lang].cats[i]; };
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── دمج المقاطع من data.js ── */
const detailed = (D.works || []).filter(w => D.showDemo || !w.demo);
const fromFiles = (D.files || []).map(item => {
  const path = item.includes("/") ? item : "videos/" + item;
  const file = path.split("/").pop(), base = file.replace(/\.[^.]+$/, "");
  const parts = base.normalize("NFC").split("_");
  const featured = parts[parts.length - 1].toLowerCase(); const isFeat = featured === "مختار" || featured === "featured"; if (isFeat) parts.pop();
  const idx = PREFIX[parts[0]] ?? PREFIX[(parts[0] || "").toLowerCase()];
  if (idx !== undefined) parts.shift(); else console.warn("تصنيف غير معروف في اسم الملف:", file);
  return { title: parts.join(" ").replace(/-/g, " ") || base, category: idx === undefined ? "" : CATS[idx], video: path, cover: "covers/" + base + ".jpg", featured: isFeat };
}).filter(f => !detailed.some(w => w.video === f.video));
const works = [...fromFiles, ...detailed].map(w => {
  const i = T.en.cats.indexOf(w.category); return i < 0 ? w : { ...w, category: CATS[i] };
});

/* ── الفيديو الافتتاحي ── */
const hv = $("#heroVideo"), hp = $("#heroPause"), narrow = matchMedia("(max-width:700px)");
function setHero() {
  const h = D.hero || {}, m = narrow.matches;
  const src = (m && h.videoMobile) || h.video || "", cover = (m && h.coverMobile) || h.cover || "";
  hv.muted = true; hv.poster = cover;
  if (src) { hv.src = src; if (reduce) { hv.autoplay = false; hv.preload = "none"; } else hv.play().catch(() => {}); }
  hp.hidden = !src; $("#heroDemo").hidden = !h.demo;
}
setHero(); narrow.addEventListener("change", setHero);
let userPaused = reduce;
const syncPause = () => hp.textContent = userPaused ? T[lang].resume : T[lang].pause;
hp.onclick = () => { userPaused = !userPaused; userPaused ? hv.pause() : hv.play().catch(() => {}); syncPause(); };
new IntersectionObserver(([e]) => { if (!e.isIntersecting) hv.pause(); else if (!userPaused && hv.src) hv.play().catch(() => {}); }).observe(hv);

/* ── سحب باللمس (الاتجاه يتبع لغة الصفحة) ── */
function swipe(node, go) {
  let x = null, y;
  node.addEventListener("pointerdown", e => { x = e.clientX; y = e.clientY; node.dataset.swiped = ""; });
  node.addEventListener("pointerup", e => {
    if (x === null) return; const dx = e.clientX - x, dy = e.clientY - y; x = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { node.dataset.swiped = "1"; go((dx > 0) === rtl() ? 1 : -1); }
  });
  node.addEventListener("pointercancel", () => x = null);
}

/* ── الأعمال المختارة ── */
const feat = works.filter(w => w.featured).slice(0, 8);
let cur = 0, capTimer;
const deck = $("#deck"), caption = $("#caption");
const cards = feat.map((w, i) => {
  const c = el("button", { type: "button", className: "card" }, el("img", { src: w.cover || "", alt: "", draggable: false, loading: "lazy" }));
  c.onclick = () => { if (deck.dataset.swiped) { deck.dataset.swiped = ""; return; } i === cur ? openPlayer(feat, cur) : show(i); };
  deck.append(c);
  const t = el("button", { type: "button" }); t.onclick = () => show(i); $("#ticks").append(t);
  return c;
});
function show(i, instant) {
  const n = feat.length; cur = (i + n) % n;
  const step = parseFloat(getComputedStyle(cards[0]).width) * (narrow.matches ? .74 : .9);
  cards.forEach((c, k) => {
    let d = ((k - cur) % n + n) % n; if (d > n / 2) d -= n;
    const a = Math.abs(d);
    c.style.transform = `translateX(${(rtl() ? -1 : 1) * d * step}px) translateZ(${-a * 110}px) rotateY(${(rtl() ? -1 : 1) * d * 17}deg)`;
    c.style.opacity = a > 2 ? 0 : 1; c.style.pointerEvents = a > 2 ? "none" : "";
    c.style.filter = a ? `brightness(${1 - a * .22})` : ""; c.style.zIndex = 5 - a;
    c.classList.toggle("on", !d); c.tabIndex = d ? -1 : 0; c.setAttribute("aria-hidden", a > 2);
  });
  [...$("#ticks").children].forEach((t, k) => t.setAttribute("aria-current", k === cur));
  const write = () => { caption.querySelector("h3").textContent = tx(feat[cur], "title"); caption.querySelector("p").textContent = catName(feat[cur].category); caption.classList.remove("out"); };
  clearTimeout(capTimer);
  if (instant) return write();
  caption.classList.add("out"); capTimer = setTimeout(write, 260);
}
if (feat.length) {
  $("#prev").onclick = () => show(cur - 1); $("#next").onclick = () => show(cur + 1);
  $("#play").onclick = () => openPlayer(feat, cur);
  deck.addEventListener("keydown", e => { if (e.key === (rtl() ? "ArrowLeft" : "ArrowRight")) show(cur + 1); if (e.key === (rtl() ? "ArrowRight" : "ArrowLeft")) show(cur - 1); });
  swipe(deck, d => show(cur + d));
  addEventListener("resize", () => show(cur, true));
} else $("#selected").hidden = true;

/* ── المعرض ── */
const BATCH = 12;
let filter = "all", shown = BATCH, cols = [], token = 0;
const grid = $("#grid");
const list = () => filter === "all" ? works : works.filter(w => w.category === filter);
const colCount = () => innerWidth < 760 ? 2 : innerWidth < 1100 ? 3 : 4;
["all", ...CATS.filter(c => works.some(w => w.category === c))].forEach(c => {
  const b = el("button", { type: "button" });
  b.dataset.cat = c; b.setAttribute("aria-pressed", c === filter);
  b.onclick = () => {
    filter = c; shown = BATCH;
    [...$("#filters").children].forEach(x => x.setAttribute("aria-pressed", x === b));
    b.scrollIntoView({ block: "nearest", inline: "nearest" });
    render();
  };
  $("#filters").append(b);
});
const loadCover = w => new Promise(res => {
  if (!w.cover) return res(null);
  const img = new Image(); img.onload = () => res(img); img.onerror = () => res(null); img.alt = ""; img.src = w.cover;
});
async function render(from = 0) {
  const mine = ++token, all = list(), part = all.slice(from, shown);
  const imgs = await Promise.all(part.map(loadCover));
  if (mine !== token) return;
  if (!from) { cols = Array.from({ length: colCount() }, () => el("div", { className: "col" })); grid.replaceChildren(...cols); }
  part.forEach((w, k) => {
    const t = el("button", { type: "button", className: "tile" },
      imgs[k] || el("div", { className: "nocover" }), el("i"),
      el("span", {}, el("b", { textContent: tx(w, "title") }), el("small", { textContent: catName(w.category) })));
    t.onclick = () => openPlayer(list(), from + k);
    cols.reduce((a, b) => b.offsetHeight < a.offsetHeight ? b : a).append(t);
  });
  const vis = Math.min(shown, all.length);
  $("#count").textContent = all.length ? T[lang].showing(vis, all.length) : T[lang].empty;
  $("#more").hidden = vis >= all.length;
}
$("#more").onclick = () => { const from = shown; shown += BATCH; render(from); };
let lastCols = colCount();
addEventListener("resize", () => { if (colCount() !== lastCols) { lastCols = colCount(); render(); } });

/* ── المشغّل ── */
const player = $("#player"), screenEl = $("#pScreen");
let queue = [], pos = 0, opener;
function embed(url) {
  let m;
  if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/))) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&playsinline=1&rel=0`;
  if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  if ((m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return null;
}
function clearScreen() {
  const v = screenEl.querySelector("video");
  if (v) { v.pause(); v.removeAttribute("src"); v.load(); }
  screenEl.replaceChildren();
}
const message = text => screenEl.append(el("div", { className: "msg", textContent: text }));
function load(i) {
  pos = i; const w = queue[pos]; clearScreen();
  $("#pTitle").textContent = tx(w, "title");
  $("#pCat").textContent = catName(w.category);
  $("#pDesc").textContent = tx(w, "description");
  $("#pExtra").textContent = [w.client && T[lang].client + (rtl() ? " " : ": ") + tx(w, "client"), w.result && T[lang].result + (rtl() ? " " : ": ") + tx(w, "result")].filter(Boolean).join(" | ");
  $("#pPos").textContent = T[lang].of(pos + 1, queue.length);
  $("#pPrev").disabled = pos === 0; $("#pNext").disabled = pos === queue.length - 1;
  const url = w.video || "", frameUrl = embed(url);
  if (!url) return message(T[lang].missing);
  if (frameUrl) {
    const f = el("iframe", { src: frameUrl, title: tx(w, "title"), allow: "autoplay; fullscreen; encrypted-media", allowFullscreen: true });
    screenEl.append(f);
    const fit = ratio => { const W = screenEl.clientWidth, H = screenEl.clientHeight, width = Math.min(W, H * ratio); f.style.width = width + "px"; f.style.height = width / ratio + "px"; };
    fit(/shorts\//.test(url) ? 9 / 16 : 16 / 9);
    loadCover(w).then(img => { if (img && f.isConnected) fit(img.naturalWidth / img.naturalHeight); });
    return;
  }
  const v = el("video", { controls: true, playsInline: true, preload: "auto", poster: w.cover || "" });
  v.setAttribute("playsinline", "");
  v.onerror = () => { if (v.isConnected && v.getAttribute("src")) message(T[lang].error); };
  v.src = url; screenEl.append(v);
  v.play().catch(err => { if (err.name === "NotAllowedError") { v.muted = true; v.play().catch(() => {}); } });
}
function openPlayer(items, i) { queue = items; opener = document.activeElement; hv.pause(); bgm.pause(); player.showModal(); bgm.pause(); load(i); }
const step = d => { const n = pos + d; if (n >= 0 && n < queue.length) load(n); };
$("#pPrev").onclick = () => step(-1); $("#pNext").onclick = () => step(1);
$("#pClose").onclick = () => player.close();
player.addEventListener("close", () => { playMusic(); clearScreen(); opener?.focus?.({ preventScroll: true }); if (!userPaused && hv.getBoundingClientRect().bottom > 0) hv.play().catch(() => {}); });
player.addEventListener("keydown", e => {
  if (e.target.tagName === "VIDEO") return;
  if (e.key === (rtl() ? "ArrowLeft" : "ArrowRight")) step(1); if (e.key === (rtl() ? "ArrowRight" : "ArrowLeft")) step(-1);
});
swipe(screenEl, step);

/* ── التواصل ── */
const c = D.contact || {}, wa = (c.whatsapp || "").replace(/\D/g, ""), ig = (c.instagram || "").replace(/^@/, "");
function contactLinks() {
  const t = T[lang]; $("#links").replaceChildren(); $("#hint").textContent = "";
  [[t.wa, wa.replace(/^966/, "0"), wa && "https://wa.me/" + wa], [t.email, c.email, c.email && "mailto:" + c.email], [t.ig, ig && "@" + ig, ig && "https://instagram.com/" + ig]]
  .filter(([, , href]) => href).forEach(([label, text, href]) => {
    const a = el("a", { href: href || "#contact" }, el("b", { textContent: label }), el("small", { textContent: text || t.nolink }));
    if (href && !href.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener"; }
    if (!href) a.onclick = e => { e.preventDefault(); $("#hint").textContent = t.addlink(label); };
    $("#links").append(a);
  });
}

/* ── موسيقى الخلفية (المتصفح ما يشغّل الصوت إلا بعد أول لمسة) ── */
const bgm = $("#bgm"), mb = $("#music");
let musicOff = false;
try { musicOff = localStorage.getItem("music") === "off"; } catch {}
const syncMusic = () => { const on = !bgm.paused; mb.setAttribute("aria-pressed", on); mb.setAttribute("aria-label", T[lang][on ? "musicOff" : "musicOn"]); mb.title = mb.getAttribute("aria-label"); };
const playMusic = () => { if (D.music && !musicOff && !player.open && !document.hidden) bgm.play().catch(() => {}); };
if (D.music) {
  bgm.src = D.music; bgm.volume = .3; mb.hidden = false;
  bgm.onplay = bgm.onpause = syncMusic;
  mb.onclick = () => { musicOff = !bgm.paused; try { localStorage.setItem("music", musicOff ? "off" : "on"); } catch {} musicOff ? bgm.pause() : playMusic(); };
  const first = e => { if (!mb.contains(e.target)) playMusic(); if (!bgm.paused || musicOff) ["click","keydown","touchend"].forEach(n => removeEventListener(n, first, true)); };
  ["click","keydown","touchend"].forEach(n => addEventListener(n, first, true));
  bgm.addEventListener("playing", () => ["click","keydown","touchend"].forEach(n => removeEventListener(n, first, true)), { once: true });
  document.addEventListener("visibilitychange", () => document.hidden ? bgm.pause() : playMusic());
  playMusic();
}

/* ── تبديل اللغة ── */
function applyLang() {
  const t = T[lang], h = document.documentElement;
  h.lang = lang; h.dir = rtl() ? "rtl" : "ltr";
  const name = tx(D, "name"), role = tx(D, "role");
  document.querySelectorAll("[data-i18n]").forEach(n => n.textContent = t[n.dataset.i18n]);
  document.querySelectorAll("[data-name]").forEach(n => n.textContent = name);
  if (D.photo) { $("#photo").src = D.photo; $("#photo").alt = name; $("#photo").hidden = false; }
  $("[data-role]").textContent = role; document.title = name + " | " + role;
  $("#bio").replaceChildren(...((lang === "en" && D.bioEn) || D.bio).map(p => el("p", { textContent: p })));
  $("#lang").textContent = rtl() ? "English" : "عربي"; $("#lang").lang = rtl() ? "en" : "ar";
  [["#prev","prevWork"],["#next","nextWork"],["#pPrev","prevVid"],["#pNext","nextVid"],["#filters","filters"],["#selected","selected"]]
    .forEach(([s, k]) => $(s).setAttribute("aria-label", t[k]));
  [...$("#filters").children].forEach(b => b.textContent = b.dataset.cat === "all" ? t.all : catName(b.dataset.cat));
  [...$("#ticks").children].forEach((b, i) => b.setAttribute("aria-label", tx(feat[i], "title")));
  cards.forEach((card, i) => card.setAttribute("aria-label", tx(feat[i], "title")));
  syncPause(); syncMusic(); contactLinks(); render();
  if (feat.length) show(cur, true);
}
$("#lang").onclick = () => { lang = rtl() ? "en" : "ar"; try { localStorage.setItem("lang", lang); } catch {} applyLang(); };
applyLang();
})();
