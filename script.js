const G = "https://encrypted-tbn0.gstatic.com/images?q=tbn:";
const tracks = [
  { n: "cachalot", s: 29086510, fav: 1, c: "ANd9GcTAP6khnOoErDFmGRtMZoueY2c0lJzsP41aSEttLbaj2w&s=10" },
  { n: "type london", s: 23652666, c: "ANd9GcThNDS5gHqaQJKV5Ucb2hwMSk0OFcCWVJwiWh8ccB1MZw&s=10" },
  { n: "sleep mode", s: 10233368, fav: 1, c: "ANd9GcQOrPz1Ywaj_x6xsxGVKt3MmHBFvH5V0FL2TifWbMWRUMN94kGkqzIQqzj-&s=10" },
  { n: "red weather", s: 8800209, c: "ANd9GcTcgqanrpSddC0MltWDYB1JJm3lluKh_LZsNhhNTOVnJA&s=10" },
  { n: "de_survivor", s: 4293267, c: "ANd9GcRAFmpCFdlgKbIaHa3qnVzllnASliehmGYz-Bfgl1au8A&s=10" },
  { n: "с888он", s: 3169316, c: "ANd9GcS8Oopkx3o0JDtSE7Ci32bwFNDhqP4Eaqsg1VRJKep5GXdXNvc3uRLcNCg&s=10" },
  { n: "one way ticket", s: 2932516, fav: 1, c: "ANd9GcTSsV3FSv_KMqHzLBk3wC3Nq9X5TcHZ2Ai0D1pPnr7zjQ&s" },
  { n: "Analog Angels", s: 2897664, c: "ANd9GcStmUdUimA4MQDTTwNKfWMNVgxH7jD6RFTKRDZNlWgEXjy3WaXpbotniGY&s=10" },
  { n: "XS", s: 2455389, c: "ANd9GcTWQ7DgyVr6Xu0f34f13NudSswtDDVfwB1jh3_5OAOcYA&s=10" },
  { n: "credits song", s: 2320067, c: "ANd9GcThVkHmiF3zrr2mTvC1OvNzX3gAClQcG0lQ7VJgfJ0q9w&s=10" },
  { n: "stay_bottom #2016", s: 2185222, c: "ANd9GcQ40XhCKGJc6IyEO7kUuzsjjQQQPuLml5eG8AUxuvwRgA&s" },
  { n: "herons", s: 2179123, c: "ANd9GcTe8oYy1qhrIxX83iEA7AuC9qSAbQqXntOmAzMqo9s56lf1VL-9TtvkDzzU&s=10" }
];
const fmt = n => (n / 1e6).toFixed(1).replace(".", ",") + " млн";
const ym = t => "https://music.yandex.ru/search?text=" + encodeURIComponent("onda andar " + t.n);
const cover = t => `<div class="cv"><b>${t.n}</b><img src="${G + t.c}" alt="обложка ${t.n}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></div>`;
const max = tracks[0].s;

document.getElementById("list").innerHTML = tracks.map((t, i) => `
  <li class="${t.fav ? "is-fav" : ""}">
    ${cover(t)}
    <div class="inf"><span class="rk">${i + 1}</span><h3>${t.n}${t.fav ? ' <em>★</em>' : ""}</h3>
      <span class="n">${fmt(t.s)}</span>
      <div class="bar"><i data-w="${(t.s / max * 100).toFixed(1)}"></i></div>
      <a class="lnk" href="${ym(t)}" target="_blank" rel="noopener">яндекс музыка</a></div>
  </li>`).join("");

document.getElementById("favs").innerHTML = tracks.filter(t => t.fav).map(t => `
  <a class="fav" href="${ym(t)}" target="_blank" rel="noopener">
    ${cover(t)}<h3>${t.n}</h3><span>${fmt(t.s)} · слушать в яндекс музыке</span>
  </a>`).join("");

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.querySelectorAll("i").forEach(i => i.style.width = i.dataset.w + "%"); io.unobserve(e.target); }
}), { threshold: .1 });
io.observe(document.getElementById("list"));

document.getElementById("roll").addEventListener("click", () => {
  const t = tracks[Math.floor(Math.random() * tracks.length)];
  document.getElementById("pick").innerHTML = `<a class="pick" href="${ym(t)}" target="_blank" rel="noopener">${cover(t)}<span>${t.n}<br><small>открыть в яндекс музыке</small></span></a>`;
});

const line = tracks.map(t => t.n).join("  ✦  ") + "  ✦  ";
document.getElementById("tk").textContent = line + line;

const btn = document.getElementById("sleep");
btn.addEventListener("click", () => {
  const on = document.body.classList.toggle("sleep");
  btn.setAttribute("aria-pressed", on);
  btn.textContent = on ? "wake up =(" : "sleep mode";
});

const boot = document.getElementById("boot");
const msgs = ["> loading onda_andar.exe_", "> type_0 ... ok", "> #2016 ... ok", "> signal: red weather"];
let k = 0;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const t = setInterval(() => { boot.textContent = msgs[++k]; if (k === msgs.length - 1) clearInterval(t); }, 700);
}
document.getElementById("y").textContent = "© " + new Date().getFullYear();

/* ===== experimental ===== */
const root = document.documentElement;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phr = ["здесь так спокойно", "хочется спать?", "дыши медленно", "никуда не надо спешить", "за окном красная погода", "можно просто послушать", "всё потом", "тише, ещё тише", "закрой глаза на минуту", "ночь длинная, музыка тоже", "ты уже почти уснул?", "мягкий свет, мягкий звук"];

/* rain */
const cv = document.getElementById("rain"), cx = cv.getContext("2d");
let W, H, drops = [];
const size = () => {
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  drops = Array.from({ length: Math.min(90, W / 12 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, l: 20 + Math.random() * 60, v: .4 + Math.random() * 1.2, a: .05 + Math.random() * .2 }));
};
addEventListener("resize", size); size();
(function rain() {
  cx.clearRect(0, 0, W, H);
  drops.forEach(p => {
    cx.strokeStyle = `rgba(226,51,31,${p.a})`; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.l * .12, p.y + p.l); cx.stroke();
    if (still) return;
    p.y += p.v; p.x -= p.v * .12;
    if (p.y > H) { p.y = -p.l; p.x = Math.random() * W; }
  });
  if (!still) requestAnimationFrame(rain);
})();

/* side rails */
const P = phr.concat(tracks.map(t => t.n));
document.getElementById("dl").innerHTML = [0, 1, 2].map(i => {
  const s = P.slice(i * 5).concat(P.slice(0, i * 5)).join("   /   ") + "   /   ";
  return `<span style="animation-duration:${70 + i * 30}s;animation-direction:${i % 2 ? "reverse" : "normal"}">${s}${s}</span>`;
}).join("");
document.getElementById("dr").innerHTML = [0, 1, 2].map(i => {
  const s = P.slice(i * 5 + 7).concat(P.slice(0, i * 5 + 7)).join("   /   ") + "   /   ";
  return `<span style="animation-duration:${85 + i * 25}s;animation-direction:${i % 2 ? "normal" : "reverse"}">${s}${s}</span>`;
}).join("");
const clk = document.getElementById("clk");
const tick = () => clk.textContent = new Date().toLocaleTimeString("ru-RU", { timeZone: "Europe/Moscow", hour: "2-digit", minute: "2-digit" });
tick(); setInterval(tick, 10000);
const pg = document.getElementById("pg"), pc = document.getElementById("pc");
const prog = () => { const m = root.scrollHeight - innerHeight, p = m > 0 ? scrollY / m : 0; pg.style.height = p * 100 + "%"; pc.textContent = Math.round(p * 100) + "%"; };
addEventListener("scroll", prog, { passive: true }); prog();

/* calm phrases */
const cal = document.getElementById("calm"), wsm = document.getElementById("wsm");
let pi = Math.floor(Math.random() * phr.length), ct;
const say = () => { cal.classList.remove("on"); setTimeout(() => { const s = phr[pi++ % phr.length]; cal.textContent = s; wsm.textContent = s; cal.classList.add("on"); }, 1700); };
const startCalm = () => { if (!ct) { say(); ct = setInterval(say, 6500); } };

/* sleep: tap anywhere or press Esc to wake */
document.querySelector(".off").addEventListener("click", () => btn.click());
addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("sleep")) btn.click(); });
document.getElementById("wake").addEventListener("click", () => btn.click());

/* intro: fullscreen glitch title flies to its place on first scroll */
if (root.classList.contains("intro")) {
  history.scrollRestoration = "manual"; scrollTo(0, 0);
  const sp = document.getElementById("splash"), c = document.getElementById("sh"), t = document.getElementById("h1");
  let done = false;
  const land = () => {
    if (done) return; done = true;
    const a = c.getBoundingClientRect(), b = t.getBoundingClientRect();
    c.style.transformOrigin = "0 0";
    c.style.transition = "transform 1.3s cubic-bezier(.7,0,.2,1)";
    c.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})`;
    sp.classList.add("fly");
    setTimeout(() => { root.classList.remove("intro"); sp.remove(); startCalm(); }, 1400);
  };
  ["wheel", "touchmove", "keydown", "click"].forEach(e => addEventListener(e, land, { once: true, passive: true }));
  setTimeout(land, 9000);
} else { startCalm(); }

/* scroll reveals, typing, counters */
const type = h => { const s = h.dataset.t; let i = 0; h.classList.add("typing"); const iv = setInterval(() => { h.textContent = s.slice(0, ++i); if (i >= s.length) { clearInterval(iv); setTimeout(() => h.classList.remove("typing"), 1200); } }, 45); };
const count = el => { const m = el.textContent.match(/\d+/)[0], to = +m, suf = el.textContent.replace(m, ""), from = to > 1000 ? to - 40 : 0, t0 = performance.now(); (function f(now) { const e = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - e, 3))) + suf; if (e < 1) requestAnimationFrame(f); })(t0); };
document.querySelectorAll(".block h2").forEach(h => { h.dataset.t = h.textContent; h.textContent = ""; });
const rvs = document.querySelectorAll(".cols p,.facts>div,.album,.fav,.tracks li,.roulette");
rvs.forEach(e => { e.classList.add("rv"); const i = [...e.parentNode.children].indexOf(e) % 6; e.style.transitionDelay = i * 80 + "ms"; });
const ro = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; ro.unobserve(el);
  if (el.tagName === "H2") type(el);
  else if (el.tagName === "DT") count(el);
  else { el.classList.add("in"); setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 1600); }
}), { threshold: .1 });
document.querySelectorAll(".block h2,.facts dt").forEach(e => ro.observe(e));
rvs.forEach(e => ro.observe(e));

/* pointer effects (mouse only) */
if (matchMedia("(hover:hover)").matches && !still) {
  document.querySelectorAll(".fav").forEach(f => {
    f.addEventListener("pointermove", e => { const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; f.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`; });
    f.addEventListener("pointerleave", () => f.style.transform = "");
  });
}
