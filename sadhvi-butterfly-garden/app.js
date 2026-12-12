/* Sadhvi's Butterfly Garden. All text and photos come from content.js. */
(() => {
  "use strict";
  const C = window.CONTENT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const PHI = 1.618033988749895;
  const params = new URLSearchParams(location.search);
  const PREVIEW = params.has("preview");
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- butterfly drawing ---------- */
  let bfId = 0;
  const PALETTES = [
    ["#f6dd8f", "#d9b45a", "#a67c2b"],
    ["#9cc4ff", "#3f7fd9", "#1d3f8f"],
    ["#dbe8ff", "#7fb0ff", "#2a5bb8"],
    ["#f6dd8f", "#7fb0ff", "#1d3f8f"],
  ];
  function butterfly(pal = PALETTES[0], slow = false) {
    const id = "g" + bfId++;
    const [a, b, c] = pal;
    const wing = `
      <path d="M0,-2 C-8,-34 -46,-48 -44,-18 C-43,-4 -20,2 0,0Z" fill="url(#${id})" stroke="${c}" stroke-width="1.2"/>
      <path d="M0,2 C-18,4 -40,22 -26,36 C-14,44 -4,24 0,4Z" fill="url(#${id})" stroke="${c}" stroke-width="1.2" opacity=".92"/>
      <circle cx="-28" cy="-20" r="4" fill="#fff" opacity=".55"/>
      <circle cx="-18" cy="22" r="2.6" fill="#fff" opacity=".45"/>`;
    return `<svg class="bf${slow ? " slow" : ""}" viewBox="-50 -50 100 100" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
      <g class="wing l">${wing}</g><g class="wing r">${wing}</g>
      <ellipse cx="0" cy="2" rx="2.6" ry="17" fill="#2a1d05"/>
      <path d="M-1,-14 C-4,-26 -10,-30 -13,-31 M1,-14 C4,-26 10,-30 13,-31" stroke="#2a1d05" stroke-width="1.4" fill="none"/>
    </svg>`;
  }

  /* ---------- golden spiral background ---------- */
  function drawSpiral() {
    const svg = $("#spiral");
    const W = 1000, H = W / PHI;
    svg.setAttribute("viewBox", `${-W * 0.1} ${-H * 0.6} ${W * 1.2} ${H * 2.2}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    let x = 0, y = 0, w = W, h = H, d = "", rects = "";
    let dir = 0; // 0: square on left, 1: top, 2: right, 3: bottom
    d = `M${x},${y + h}`;
    for (let i = 0; i < 12; i++) {
      const s = Math.min(w, h);
      rects += `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      if (dir === 0) { d += ` A${s},${s} 0 0 1 ${x + s},${y}`; x += s; w -= s; }
      else if (dir === 1) { d += ` A${s},${s} 0 0 1 ${x + w},${y + s}`; y += s; h -= s; }
      else if (dir === 2) { d += ` A${s},${s} 0 0 1 ${x + w - s},${y + h}`; w -= s; }
      else { d += ` A${s},${s} 0 0 1 ${x},${y + h - s}`; h -= s; }
      dir = (dir + 1) % 4;
    }
    svg.innerHTML = `<g>${rects}<path d="${d}"/></g>`;
  }

  /* ---------- gold dust ---------- */
  function startDust() {
    const cv = $("#dust"), ctx = cv.getContext("2d");
    let W, H, dpr;
    const N = Math.min(70, Math.round(innerWidth / 10));
    const ps = [];
    function size() { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px"; }
    size(); addEventListener("resize", size);
    for (let i = 0; i < N; i++) ps.push({ x: Math.random(), y: Math.random(), r: rand(.4, 1.8), v: rand(.00005, .0003), t: rand(0, 6.28), gold: Math.random() < .65 });
    (function loop() {
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.y -= p.v; p.t += .02; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        const a = .35 + .35 * Math.sin(p.t);
        ctx.beginPath(); ctx.arc((p.x + Math.sin(p.t * .3) * .01) * W, p.y * H, p.r * dpr, 0, 6.283);
        ctx.fillStyle = p.gold ? `rgba(246,221,143,${a})` : `rgba(156,196,255,${a})`;
        ctx.shadowBlur = 8 * dpr; ctx.shadowColor = p.gold ? "#f6dd8f" : "#9cc4ff"; ctx.fill();
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- ambient butterflies drifting across the page ---------- */
  function startAmbient() {
    const box = $("#ambient");
    const flyers = [];
    for (let i = 0; i < 4; i++) {
      const d = el("div", "ambient-bf", butterfly(PALETTES[i % 4], true));
      box.appendChild(d);
      flyers.push({ d, x: rand(0, innerWidth), y: rand(0, innerHeight), a: rand(0, 6.28), s: rand(.25, .6), w: rand(.004, .012) });
    }
    (function loop() {
      for (const f of flyers) {
        f.a += rand(-f.w, f.w) * 4; f.x += Math.cos(f.a) * f.s; f.y += Math.sin(f.a) * f.s - .08;
        if (f.x < -40) f.x = innerWidth + 30; if (f.x > innerWidth + 40) f.x = -30;
        if (f.y < -40) f.y = innerHeight + 30; if (f.y > innerHeight + 40) f.y = -30;
        f.d.style.transform = `translate(${f.x}px,${f.y}px) rotate(${(f.a * 57.3 + 90) % 360}deg)`;
      }
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- modal ---------- */
  const modal = $("#modal");
  function openModal(text, img) {
    $(".modal-text", modal).textContent = text;
    const im = $(".modal-img", modal);
    if (img) { im.src = img; im.hidden = false; im.onerror = () => (im.hidden = true); } else im.hidden = true;
    modal.hidden = false;
    return new Promise((res) => (modal._close = res));
  }
  function closeModal() { modal.hidden = true; modal._close && modal._close(); modal._close = null; }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- music ---------- */
  const bgA = $("#bg-audio"), fiA = $("#finale-audio"), mBtn = $("#music-btn");
  const audioOK = { bg: false, fi: false };
  let current = null;
  function probeAudio(a, src, key) {
    if (!src) return;
    a.preload = "auto"; a.src = src;
    a.addEventListener("canplay", () => { audioOK[key] = true; mBtn.hidden = false; }, { once: true });
    a.addEventListener("error", () => { audioOK[key] = false; }, { once: true });
    a.load();
  }
  function play(a) {
    if (current && current !== a) fade(current, 0, () => current.pause());
    current = a; a.volume = 0; const p = a.play();
    if (p && p.catch) p.catch(() => {});
    fade(a, .8); mBtn.classList.add("playing");
  }
  function fade(a, to, done) {
    const from = a.volume, t0 = performance.now(), dur = 1200;
    (function step(t) { const k = Math.min(1, (t - t0) / dur); a.volume = from + (to - from) * k; if (k < 1) requestAnimationFrame(step); else done && done(); })(t0);
  }
  mBtn.addEventListener("click", () => {
    const a = current || (audioOK.bg ? bgA : fiA);
    if (!a.paused) { a.pause(); mBtn.classList.remove("playing"); } else play(a);
  });
  probeAudio(bgA, C.music?.background?.src, "bg");
  probeAudio(fiA, C.music?.finale?.src, "fi");

  /* ---------- countdown ---------- */
  function startCountdown() {
    const cd = C.countdown || {};
    const target = cd.unlockAt ? new Date(cd.unlockAt).getTime() : 0;
    if (!cd.enabled || PREVIEW || !target || Date.now() >= target) return showGate();
    const scr = $("#countdown"); scr.hidden = false;
    $(".cd-title", scr).textContent = cd.title || "";
    $(".cd-sub", scr).textContent = cd.subtitle || "";
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      if (s <= 0) { clearInterval(iv); scr.hidden = true; return showGate(); }
      const u = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      for (const k in u) $(`[data-u="${k}"]`, scr).textContent = String(u[k]).padStart(2, "0");
    };
    const iv = setInterval(tick, 1000); tick();
  }

  /* ---------- gate ---------- */
  const norm = (s) => String(s).toLowerCase().replace(/(\d+)(st|nd|rd|th)/g, "$1").replace(/[^a-z0-9]/g, "");
  function showGate() {
    if (localStorage.getItem("sbg-open") === "1" && !params.has("gate")) return enterGarden(false);
    const g = $("#gate"); g.hidden = false;
    $(".gate-name", g).textContent = C.herName;
    $(".gate-q", g).textContent = C.gate.question;
    $(".emerge", g).innerHTML = butterfly(PALETTES[0]);
    const input = $("#gate-input"), msg = $(".gate-msg", g);
    const ok = new Set(C.gate.answers.map(norm));
    let tries = 0, opening = false;
    $("#gate-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (opening) return;
      const v = norm(input.value);
      if (!v) return;
      if (ok.has(v)) {
        opening = true;
        input.blur(); msg.textContent = "It's you. Welcome in.";
        $(".cocoon", g).classList.add("open"); $(".emerge", g).classList.add("go");
        if (audioOK.bg) play(bgA);
        localStorage.setItem("sbg-open", "1");
        setTimeout(() => { g.style.transition = "opacity .9s"; g.style.opacity = 0; }, 1900);
        setTimeout(() => { g.hidden = true; enterGarden(true); }, 2700);
      } else {
        tries++;
        msg.textContent = C.gate.wrongReplies[(tries - 1) % C.gate.wrongReplies.length] + (tries >= 2 && C.gate.hint ? ` Hint: ${C.gate.hint}` : "");
        $("#gate-form").classList.remove("shake"); void $("#gate-form").offsetWidth; $("#gate-form").classList.add("shake");
      }
    });
  }

  /* ---------- build the garden ---------- */
  let gardenBuilt = false;
  function enterGarden(fromGate) {
    if (gardenBuilt) return;
    gardenBuilt = true;
    document.body.classList.remove("locked");
    $("#garden").hidden = false;
    if (!fromGate) {
      // returning visitor: start music on first tap anywhere
      const once = () => { if (audioOK.bg && !current) play(bgA); removeEventListener("pointerdown", once); };
      addEventListener("pointerdown", once);
    }
    buildHero(); buildChildhood(); buildTimeline(); buildNotes(); buildCertificate();
    buildGame(); buildQuiz(); buildCake(); buildLetterShell();
    buildStickers();
    $(".footer-butterfly").innerHTML = butterfly(PALETTES[1], true);
    $(".from-name").textContent = C.fromName;
    observeReveals();
    window.scrollTo(0, 0);
  }

  function buildHero() {
    $(".hero-kicker").textContent = C.hero.kicker;
    $(".hero-title").textContent = C.hero.title;
    $(".hero-sub").textContent = C.hero.subtitle;
    $(".hero-butterfly").innerHTML = butterfly(PALETTES[3]);
  }

  function polaroid(item, caption) {
    const f = el("figure", "polaroid");
    f.style.margin = 0;
    let media;
    if (item.type === "video") {
      media = el("video"); media.src = item.src; media.controls = true; media.playsInline = true; media.preload = "metadata";
    } else {
      media = el("img"); media.src = item.src || item; media.alt = caption || ""; media.loading = "lazy";
      media.addEventListener("click", () => openModal(caption || "", media.src));
    }
    media.addEventListener("error", () => { f.remove(); checkChildhood(); });
    f.appendChild(media);
    if (caption) f.appendChild(el("figcaption", "", esc(caption)));
    return f;
  }

  function checkChildhood() {
    const grid = $("#childhood-grid");
    $("#childhood").hidden = grid.children.length === 0;
  }
  function buildChildhood() {
    const grid = $("#childhood-grid");
    (C.childhood || []).forEach((c) => grid.appendChild(polaroid(c, c.caption)));
    checkChildhood();
    // also hide the arrow target issue: scroll cue goes to first visible section
    $(".scroll-cue").addEventListener("click", (e) => {
      e.preventDefault();
      ($("#childhood").hidden ? $("#story") : $("#childhood")).scrollIntoView({ behavior: "smooth" });
    });
  }

  function buildTimeline() {
    const ol = $("#timeline");
    C.timeline.forEach((t, i) => {
      const li = el("li", "stop reveal");
      li.innerHTML = `<div class="marker">${butterfly(PALETTES[i % 4], true)}</div>
        <div class="date">${esc(t.date)}</div><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>`;
      if (t.link) li.appendChild(el("a", "more", "see the document →")).setAttribute("href", t.link);
      if (t.photos && t.photos.length) {
        const ph = el("div", "photos");
        t.photos.forEach((p) => ph.appendChild(polaroid({ src: p }, "")));
        li.appendChild(ph);
      }
      ol.appendChild(li);
      // drop a folded note into the path every few stops
      if (i % 4 === 2) { const s = el("div", "note-slot"); li.appendChild(s); }
    });
  }

  function buildNotes() {
    const notes = C.notes || [];
    $$(".note-slot").forEach((slot, i) => {
      if (i >= notes.length) return;
      const b = el("button", "folded", "open me");
      const left = i % 2 === 0;
      b.style.setProperty("--r", (left ? -1 : 1) * rand(6, 14) + "deg");
      b.style[left ? "left" : "right"] = `max(6px, calc(50% - min(46rem, 100vw) / 2 + ${rand(4, 20)}px))`;
      if (slot.closest(".stop")) { b.style.top = "auto"; b.style.bottom = "8px"; b.style.right = "0"; b.style.left = "auto"; }
      b.addEventListener("click", () => { b.classList.add("read"); openModal(notes[i]); });
      slot.appendChild(b);
    });
  }

  function buildCertificate() {
    const c = C.certificate;
    $(".cert-title").textContent = c.title;
    $(".cert-body").textContent = c.body;
    $(".stamp-text").innerHTML = `${esc(c.department)}<br>★ certified ★<br>cheek ownership`;
    $(".sig-signed").textContent = c.signedBy;
    $(".sig-witness").textContent = c.witness;
    $(".cert-date").textContent = c.date;
    $(".cert-footer").textContent = c.footer;
    const replies = [
      "Objection overruled.",
      "Objection noted, laughed at, and overruled.",
      "The Court of Arnab has reviewed your objection. Denied.",
      "You may appeal to the Supreme Court of Cuteness. (I'm also the judge there.)",
      "Stamped again, for safety.",
    ];
    let n = 0;
    $("#cert-object").addEventListener("click", () => {
      $(".cert-objection").textContent = replies[n++ % replies.length];
      const s = $(".cert-stamp"); s.classList.remove("thud"); void s.offsetWidth; s.classList.add("thud");
    });
  }


  /* ---------- floating cut-out stickers ---------- */
  function buildStickers() {
    (C.stickers || []).forEach((st, i) => {
      const host = $(st.where); if (!host) return;
      const w = el("div", "sticker " + (st.side === "left" ? "left" : "right"));
      w.style.setProperty("--r", (st.side === "left" ? -1 : 1) * rand(5, 11) + "deg");
      w.style.animationDelay = -rand(0, 4) + "s";
      const img = el("img"); img.src = st.src; img.alt = ""; img.loading = "lazy";
      img.addEventListener("error", () => w.remove());
      const bub = el("span", "bubble", esc(st.caption || ""));
      w.append(img, bub);
      w.addEventListener("click", () => {
        w.classList.remove("wiggle"); void w.offsetWidth; w.classList.add("wiggle", "talk");
        clearTimeout(w._t); w._t = setTimeout(() => w.classList.remove("talk"), 2600);
      });
      host.appendChild(w);
    });
    if (C.usPhoto) {
      const u = el("figure", "us");
      u.innerHTML = `<img src="${esc(C.usPhoto.src)}" alt="" loading="lazy"><figcaption>${esc(C.usPhoto.caption || "")}</figcaption>`;
      $("img", u).addEventListener("error", () => u.remove());
      $(".footer").insertBefore(u, $(".footer p"));
    }
  }

  /* ---------- catch 18 butterflies ---------- */
  function buildGame() {
    const stage = $("#stage"), dots = $("#jar-dots"), count = $("#jar-count");
    const TOTAL = C.age || 18;
    const items = C.butterflies.slice(0, TOTAL);
    while (items.length < TOTAL) items.push(C.butterflies[items.length % C.butterflies.length]);
    for (let i = 0; i < TOTAL; i++) dots.appendChild(el("i"));
    count.textContent = `0 / ${TOTAL}`;
    let caught = 0, spawned = 0, running = false, paused = false;
    const flyers = new Set();

    function spawn() {
      if (spawned >= TOTAL) return;
      const idx = spawned++;
      const b = el("button", "flyer", butterfly(PALETTES[idx % 4]));
      b.setAttribute("aria-label", "Catch the butterfly");
      const W = stage.clientWidth, H = stage.clientHeight;
      const f = { b, idx, x: rand(0, W - 64), y: H + 10, a: -Math.PI / 2 + rand(-.6, .6), s: rand(1.1, 1.9), t: rand(0, 9) };
      b.addEventListener("pointerdown", (e) => { e.preventDefault(); catchIt(f); });
      stage.appendChild(b); flyers.add(f);
    }
    async function catchIt(f) {
      if (!flyers.has(f) || paused) return;
      flyers.delete(f); caught++;
      f.b.classList.add("caught");
      f.b.style.transform = `translate(${stage.clientWidth / 2 - 32}px, -80px) scale(.3)`;
      setTimeout(() => f.b.remove(), 650);
      dots.children[caught - 1].classList.add("on");
      count.textContent = `${caught} / ${TOTAL}`;
      const it = items[caught - 1];
      paused = true;
      await openModal(it.text, it.photo);
      paused = false;
      if (caught >= TOTAL) finish();
      else while (flyers.size < 3 && spawned < TOTAL) spawn();
    }
    function finish() {
      running = false;
      stage.innerHTML = `<div class="stage-done">All ${TOTAL} years, caught.<br>Every single one of them led to me meeting you.</div>`;
      burst(stage, 18);
    }
    function loop() {
      if (!running) return;
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!paused) for (const f of flyers) {
        f.t += .03; f.a += Math.sin(f.t * 1.7) * .045 + rand(-.05, .05);
        f.x += Math.cos(f.a) * f.s; f.y += Math.sin(f.a) * f.s;
        if (f.x < 0) { f.x = 0; f.a = Math.PI - f.a; }
        if (f.x > W - 64) { f.x = W - 64; f.a = Math.PI - f.a; }
        if (f.y < 0) { f.y = 0; f.a = -f.a; }
        if (f.y > H - 64 && Math.sin(f.a) > 0) { f.a = -f.a; }
        f.b.style.transform = `translate(${f.x}px,${f.y}px) rotate(${f.a * 57.3 + 90}deg)`;
      }
      requestAnimationFrame(loop);
    }
    $("#game-start").addEventListener("click", () => {
      $("#game-start").remove(); running = true;
      for (let i = 0; i < 3; i++) setTimeout(spawn, i * 500);
      loop();
    });
  }

  /* golden butterflies bursting out of an element */
  function burst(container, n) {
    const r = container.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const d = el("div", "", butterfly(PALETTES[i % 4]));
      Object.assign(d.style, { position: "fixed", left: r.left + r.width / 2 - 20 + "px", top: r.top + r.height / 2 - 20 + "px", width: "40px", height: "40px", zIndex: 55, pointerEvents: "none", transition: `transform ${rand(2, 3.4)}s cubic-bezier(.2,.6,.3,1), opacity 1s ${rand(2, 3)}s` });
      document.body.appendChild(d);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const ang = rand(0, 6.28), dist = rand(120, Math.max(innerWidth, innerHeight) * .7);
        d.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist - 150}px) rotate(${rand(-60, 60)}deg) scale(${rand(.7, 1.4)})`;
        d.style.opacity = 0;
      }));
      setTimeout(() => d.remove(), 4800);
    }
  }

  /* ---------- quiz with runaway buttons ---------- */
  function buildQuiz() {
    const Q = C.quiz, opts = $("#quiz-options"), fb = $("#quiz-feedback"), next = $("#quiz-next");
    let qi = 0;
    function render() {
      const q = Q[qi];
      $("#quiz-progress").textContent = `Question ${qi + 1} of ${Q.length}`;
      $("#quiz-q").textContent = q.q;
      fb.textContent = ""; next.hidden = true; opts.innerHTML = "";
      q.options.forEach((o) => {
        const b = el("button", "btn " + (o.correct ? "gold" : "ghost runner"), esc(o.label));
        b.type = "button";
        if (o.correct) b.addEventListener("click", () => right(q));
        else {
          const run = (e) => { if (e) { e.preventDefault(); e.stopPropagation(); } runAway(b); };
          b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") run(); });
          b.addEventListener("pointerdown", run);
          b.addEventListener("touchstart", run, { passive: false });
          b.addEventListener("click", run);
          b.addEventListener("focus", () => b.blur());
        }
        opts.appendChild(b);
      });
    }
    function hitsGold(x, y) {
      const or = opts.getBoundingClientRect(), bw = 230, bh = 56;
      return $$(".btn.gold", opts).some((g) => {
        const r = g.getBoundingClientRect(), gx = r.left - or.left, gy = r.top - or.top;
        return x < gx + r.width + 6 && x + bw > gx - 6 && y < gy + r.height + 6 && y + bh > gy - 6;
      });
    }
    function runAway(b) {
      const card = $("#quiz-card");
      const cr = card.getBoundingClientRect(), or = opts.getBoundingClientRect(), br = b.getBoundingClientRect();
      if (!b.classList.contains("moved")) {
        b.style.left = br.left - or.left + "px"; b.style.top = br.top - or.top + "px";
        b.classList.add("moved"); void b.offsetWidth;
      }
      // keep it inside the card, away from where it was
      const minX = cr.left - or.left + 8, maxX = cr.right - or.left - br.width - 8;
      const minY = 0, maxY = cr.bottom - or.top - br.height - 8;
      let nx, ny, tries = 0;
      do { nx = rand(minX, maxX); ny = rand(minY, maxY); tries++; }
      while (tries < 40 && (Math.hypot(nx - (br.left - or.left), ny - (br.top - or.top)) < 110 || hitsGold(nx, ny)));
      b.style.left = nx + "px"; b.style.top = ny + "px";
      b.style.transform = `rotate(${rand(-12, 12)}deg)`;
      fb.textContent = pick(C.quizTaunts);
    }
    function right(q) {
      fb.textContent = q.right;
      $$(".runner", opts).forEach((b) => { b.style.opacity = 0; b.style.pointerEvents = "none"; });
      burst($("#quiz-q"), 5);
      next.hidden = false;
      next.textContent = qi === Q.length - 1 ? "See my result" : "Next";
    }
    next.addEventListener("click", () => {
      if (qi < Q.length - 1) { qi++; render(); }
      else {
        $("#quiz-progress").textContent = "Result";
        $("#quiz-q").textContent = "100%. Distinction. Topper of the batch.";
        opts.innerHTML = ""; next.hidden = true;
        fb.textContent = "Your prize is waiting just below.";
      }
    });
    render();
  }

  /* ---------- cake, candles, mic ---------- */
  let candlesLeft = 0, finaleDone = false;
  function buildCake() {
    $(".cake-name").textContent = C.herName;
    const box = $("#candles"), N = C.age || 18;
    const back = Math.floor(N / 2), front = N - back;
    const place = (count, isBack, offset) => {
      for (let i = 0; i < count; i++) {
        const c = el("button", "candle" + (isBack ? " back" : ""));
        c.setAttribute("aria-label", "Blow out candle");
        c.style.left = ((i + .5 + offset) / (count + offset * 2 - (isBack ? 0 : 0))) * 100 + "%";
        c.appendChild(el("span", "flame"));
        c.addEventListener("click", () => blowOut(c));
        box.appendChild(c);
      }
    };
    place(back, true, .5); place(front, false, 0);
    candlesLeft = N;
    $("#blow-btn").addEventListener("click", () => blowSome(N, 70));
    $("#mic-btn").addEventListener("click", startMic);
  }
  function blowOut(c) {
    if (c.classList.contains("out")) return;
    c.classList.add("out"); candlesLeft--;
    if (candlesLeft === 0) setTimeout(finale, 700);
  }
  function blowSome(n, gap = 60) {
    const lit = $$(".candle:not(.out)").sort(() => Math.random() - .5).slice(0, n);
    lit.forEach((c, i) => setTimeout(() => blowOut(c), i * gap));
  }
  let micStream;
  async function startMic() {
    const msg = $("#cake-msg");
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      msg.textContent = "No mic? No problem. Tap the flames instead.";
      return;
    }
    msg.textContent = "Now blow, pretty lil baby!";
    $("#mic-btn").disabled = true;
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const src = ac.createMediaStreamSource(micStream);
    const an = ac.createAnalyser(); an.fftSize = 512; src.connect(an);
    const data = new Uint8Array(an.fftSize);
    let base = 0, frames = 0, last = 0;
    (function listen(t) {
      if (candlesLeft === 0) { micStream.getTracks().forEach((tr) => tr.stop()); ac.close(); return; }
      an.getByteTimeDomainData(data);
      let sum = 0; for (const v of data) { const x = (v - 128) / 128; sum += x * x; }
      const rms = Math.sqrt(sum / data.length);
      frames++;
      if (frames < 30) base = Math.max(base, rms); // calibrate on room noise
      else if (rms > Math.max(.12, base * 2.5) && t - last > 90) { last = t; blowSome(rms > .3 ? 3 : 1); }
      requestAnimationFrame(listen);
    })(performance.now());
  }

  function finale() {
    if (finaleDone) return; finaleDone = true;
    $("#cake-msg").textContent = "Wish granted. Happy birthday, Sadhvi!";
    if (audioOK.fi) play(fiA);
    fireworks(7000);
    burst($(".cake-wrap"), 24);
    const L = $("#letter"); L.hidden = false;
    setTimeout(() => L.scrollIntoView({ behavior: "smooth", block: "start" }), 2600);
  }

  /* ---------- fireworks ---------- */
  function fireworks(ms) {
    const cv = $("#fireworks"), ctx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    const parts = [], cols = ["#f6dd8f", "#d9b45a", "#9cc4ff", "#3f7fd9", "#ffffff", "#dbe8ff"];
    const end = performance.now() + ms; let nextShot = 0;
    function shoot() {
      const x = rand(.15, .85) * cv.width, y = rand(.12, .45) * cv.height, col = pick(cols), n = 60;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.283, sp = rand(1.5, 4.5) * dpr;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col });
      }
    }
    (function loop(t) {
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalCompositeOperation = "lighter";
      if (t < end && t > nextShot) { shoot(); nextShot = t + rand(250, 650); }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.x += p.vx; p.y += p.vy; p.vy += .04 * dpr; p.vx *= .985; p.vy *= .985; p.life -= .012;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = p.life; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 2 * dpr, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (t < end || parts.length) requestAnimationFrame(loop); else ctx.clearRect(0, 0, cv.width, cv.height);
    })(performance.now());
  }

  /* ---------- the letter ---------- */
  function buildLetterShell() {
    const W = C.wish;
    if (W && W.lines && W.lines.length) {
      $("#wish").innerHTML =
        `<p class="kicker">${esc(W.kicker || "")}</p><h2>${esc(W.title || "")}</h2>` +
        `<ul class="wish-list">${W.lines.map((l) => `<li class="wline">${esc(l)}</li>`).join("")}</ul>` +
        (W.closing ? `<p class="wish-closing wline">${esc(W.closing)}</p>` : "");
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .3 });
      $$(".wline", $("#wish")).forEach((l) => io.observe(l));
    } else $("#wish").remove();
    $(".env-seal").innerHTML = butterfly(["#fff6d6", "#f6dd8f", "#a67c2b"], true);
    const env = $("#envelope");
    const open = () => {
      if (env.classList.contains("open")) return;
      env.classList.add("open"); $(".env-hint").textContent = "";
      setTimeout(renderLetter, 700);
    };
    env.addEventListener("click", open);
    env.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    // if she skips the cake, let her still reach the letter
    if (params.has("letter")) $("#letter").hidden = false;
  }
  function renderLetter() {
    const L = C.letter, paper = $("#paper");
    paper.innerHTML =
      `<p class="greet line">${esc(L.greeting)}</p>` +
      L.paragraphs.map((p) => `<p class="line">${esc(p)}</p>`).join("") +
      `<p class="signoff line">${esc(L.signoff)}</p><p class="sign line">${esc(L.signature)}</p>` +
      (L.ps ? `<p class="ps line">${esc(L.ps)}</p>` : "");
    paper.hidden = false;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .2 });
    $$(".line", paper).forEach((p) => io.observe(p));
    setTimeout(() => paper.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
  }

  /* ---------- scroll reveals ---------- */
  function observeReveals() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".reveal").forEach((r) => io.observe(r));
  }

  /* ---------- go ---------- */
  drawSpiral(); startDust(); startAmbient();
  startCountdown();
})();
