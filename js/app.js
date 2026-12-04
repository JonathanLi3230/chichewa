(function () {
  "use strict";
  const D = window.CHICHEWA;
  const app = document.getElementById("app");
  const TRIP = new Date(2027, 4, 1); // 1 May 2027 — change if your dates firm up

  /* ---------- storage (fails quietly in private mode) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("ny:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("ny:" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’`]/g, "'");
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  const units = D.lessons.map((l, i) => ({ ...l, kind: "lesson", num: i === 0 ? "" : String(i) }))
    .concat(D.dialogues.map((d, i) => ({ ...d, kind: "dialogue", num: "D" + (i + 1) })));
  const unitById = id => units.find(u => u.id === id);

  /* Every phrase, for search and practice */
  const allItems = [];
  D.lessons.forEach(l => l.sections.forEach(s => { if (!s.nodeck) s.rows.forEach(r => allItems.push({ en: r[0], ny: r[1], note: r[2], deck: l.id, src: l.title, href: "#/lesson/" + l.id })); }));
  D.dialogues.forEach(d => d.lines.forEach(r => allItems.push({ en: r[2], ny: r[1], deck: d.id, src: d.title, href: "#/lesson/" + d.id })));
  D.phrasebook.forEach(p => p.rows.forEach(r => allItems.push({ en: r[0], ny: r[1], note: r[2], deck: "pb:" + p.id, src: "Phrasebook: " + p.title, href: "#/phrases/" + p.id, trip: true })));
  allItems.forEach(it => it.key = norm(it.ny + "|" + it.en));

  /* ---------- audio player ---------- */
  const icons = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>'
  };
  const fmt = t => isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "0:00";
  function playerHTML(src, label) {
    return `<div class="player" data-src="${esc(src)}">
      <button class="play" aria-label="Play recording">${icons.play}</button>
      <div class="bar"><span class="cur">0:00</span><input type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek"><span class="dur">0:00</span></div>
      <div class="ctrls">
        <button data-act="back" aria-label="Back 5 seconds">−5s</button>
        <button data-act="rate" aria-label="Playback speed">1×</button>
        <button data-act="loop" aria-pressed="false">Loop</button>
      </div>
      <p class="player-label">${esc(label)}</p>
    </div>`;
  }
  let currentAudio = null;
  function wirePlayer(el) {
    const a = new Audio(); a.preload = "metadata"; a.src = el.dataset.src;
    const play = $(".play", el), range = $("input", el), cur = $(".cur", el), dur = $(".dur", el);
    const rates = [1, 0.75, 0.5]; let ri = 0;
    play.onclick = () => {
      if (a.paused) { if (currentAudio && currentAudio !== a) currentAudio.pause(); currentAudio = a; a.play().catch(() => toast("This recording isn't available offline yet.")); }
      else a.pause();
    };
    a.onplay = () => { play.innerHTML = icons.pause; play.setAttribute("aria-label", "Pause recording"); };
    a.onpause = a.onended = () => { play.innerHTML = icons.play; play.setAttribute("aria-label", "Play recording"); };
    a.onloadedmetadata = () => { dur.textContent = fmt(a.duration); };
    a.ontimeupdate = () => { cur.textContent = fmt(a.currentTime); if (a.duration) range.value = (a.currentTime / a.duration) * 100; };
    range.oninput = () => { if (a.duration) a.currentTime = (range.value / 100) * a.duration; };
    $$(".ctrls button", el).forEach(b => b.onclick = () => {
      const act = b.dataset.act;
      if (act === "back") a.currentTime = Math.max(0, a.currentTime - 5);
      if (act === "rate") { ri = (ri + 1) % rates.length; a.playbackRate = rates[ri]; b.textContent = rates[ri] + "×"; b.setAttribute("aria-pressed", ri > 0); }
      if (act === "loop") { a.loop = !a.loop; b.setAttribute("aria-pressed", a.loop); }
    });
    return a;
  }
  function stopAudio() { if (currentAudio) { currentAudio.pause(); currentAudio = null; } }

  /* ---------- views ---------- */
  function rowsHTML(rows) {
    return `<ul class="rows">${rows.map(r => `<li><span class="ny" lang="ny">${esc(r[1])}</span><span class="en">${esc(r[0])}</span>${r[2] ? `<span class="note">${esc(r[2])}</span>` : ""}</li>`).join("")}</ul>`;
  }

  function planDone() { return store.get("plan", {}); }
  function stepComplete(i) { const d = planDone(); return D.plan[i].items.every((_, j) => d[i + ":" + j]); }

  function viewHome() {
    const days = Math.ceil((TRIP - new Date()) / 864e5);
    const weeks = Math.round(days / 7);
    const count = days > 14 ? `<strong>About ${weeks} weeks</strong> until May. Twenty minutes a few times a week is enough to greet people properly, get around Blantyre and handle the market.`
      : days > 0 ? `<strong>${days} days</strong> to go. Focus on greetings and the phrasebook now.`
      : `You're in May. <strong>Moni, Malawi!</strong> The phrasebook works offline.`;
    let next = D.plan.findIndex((_, i) => !stepComplete(i));
    const nextHTML = next === -1
      ? `<div class="next"><span class="label">Study plan finished</span><h2>Keep the flashcards going</h2><a class="go" href="#/practice">Practise</a></div>`
      : `<div class="next"><span class="label">Up next in your plan: step ${next + 1} of ${D.plan.length}</span><h2>${esc(D.plan[next].title)}</h2>
          <ul class="next-items">${D.plan[next].items.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          <a class="go" href="${D.plan[next].links[0] ? "#/lesson/" + D.plan[next].links[0] : "#/phrases"}">Start</a></div>`;
    return `<section class="hero">
        <p class="exchange" lang="ny">
          <span class="q">Muli bwanji?</span><span class="gloss">How are you?</span>
          <span class="a">Ndili bwino, kaya inu?</span><span class="gloss">I'm fine, and you?</span>
        </p>
        <p class="countdown">${count}</p>
        ${nextHTML}
      </section>
      <div class="split">
        <section><h2>Peace Corps lessons</h2>
          <ul class="linklist">${["l2", "l3", "l6", "l10", "d3"].map(id => { const u = unitById(id); return `<li><a href="#/lesson/${id}"><span class="ny">${esc(u.title)}</span><span class="en">${u.kind === "dialogue" ? "Dialogue" : "Lesson " + u.num}</span></a></li>`; }).join("")}</ul>
          <p><a href="#/lessons">All 13 lessons and 3 dialogues</a></p>
        </section>
        <section><h2>For Blantyre</h2>
          <ul class="linklist">${D.phrasebook.slice(0, 5).map(p => `<li><a href="#/phrases/${p.id}"><span class="ny">${esc(p.title)}</span><span class="en">${p.rows.length} phrases</span></a></li>`).join("")}</ul>
          <p><a href="#/culture">Greetings, handshakes and other customs</a></p>
        </section>
      </div>`;
  }

  function viewLessons() {
    const done = store.get("done", {});
    const li = u => `<li><a href="#/lesson/${u.id}"><span class="num">${u.num || "·"}</span>
      <span class="t">${esc(u.title)}${u.ny ? ` <span class="en" lang="ny">${esc(u.ny)}</span>` : ""}</span>
      ${done[u.id] ? `<span class="done">Done</span>` : ""}
      <span class="b">${esc(u.blurb || (u.lines.length + " lines, with recording"))}</span></a></li>`;
    return `<div class="wrap"><h1>Lessons</h1>
      <p class="lede">Peace Corps/Malawi's pre-departure course. Each lesson has its original recording: play it, pause, and repeat out loud.</p>
      <ul class="lessons">${units.filter(u => u.kind === "lesson").map(li).join("")}</ul>
      <h2>Dialogues</h2>
      <ul class="lessons">${units.filter(u => u.kind === "dialogue").map(li).join("")}</ul></div>`;
  }

  function viewLesson(id) {
    const u = unitById(id);
    if (!u) return `<h1>Lesson not found</h1><p><a href="#/lessons">See all lessons</a></p>`;
    const i = units.indexOf(u), prev = units[i - 1], nextU = units[i + 1];
    const done = store.get("done", {})[id];
    const label = u.kind === "dialogue" ? `Dialogue ${u.num.slice(1)}` : u.num ? `Lesson ${u.num}` : "Introduction";
    let body = "";
    if (u.kind === "dialogue") {
      body = `<ul class="script">${u.lines.map(l => `<li><span class="who">${esc(l[0])}</span><span class="ny" lang="ny">${esc(l[1])}</span><span class="en">${esc(l[2])}</span></li>`).join("")}</ul>
        ${u.note ? `<div class="notes"><h2>Note</h2><p>${esc(u.note)}</p></div>` : ""}`;
    } else {
      body = (u.body || []).map(p => `<p class="wrap">${esc(p)}</p>`).join("") +
        u.sections.map(s => `<h3>${esc(s.heading)}</h3>${rowsHTML(s.rows)}`).join("") +
        (u.notes ? `<div class="notes"><h2>How it works</h2><ul>${u.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>` : "") +
        (u.fixes ? `<details class="fixes"><summary>Changes from the printed booklet</summary><ul>${u.fixes.map(n => `<li>${esc(n)}</li>`).join("")}</ul></details>` : "");
    }
    const hasRows = u.kind === "dialogue" || u.sections.length;
    return `<nav class="crumbs"><a href="#/lessons">Lessons</a> / ${label}</nav>
      <header class="lesson-head"><h1>${esc(u.title)}${u.ny ? `<span class="en" lang="ny">${esc(u.ny)}</span>` : ""}</h1></header>
      ${playerHTML(u.audio, `Peace Corps recording · ${label}`)}
      ${hasRows ? `<div class="toolbar">
        <button class="btn" data-act="hide" aria-pressed="false">Hide English</button>
        ${u.kind === "lesson" && u.sections.some(s => !s.nodeck) ? `<a class="btn" href="#/practice?deck=${u.id}">Practise this lesson</a>` : ""}
        ${u.kind === "dialogue" ? `<a class="btn" href="#/practice?deck=${u.id}">Practise these lines</a>` : ""}
      </div>` : ""}
      <div class="lesson-body">${body}</div>
      <div class="pager">
        <button class="btn ${done ? "" : "primary"}" data-act="done">${done ? "Marked as done" : "Mark as done"}</button>
        ${nextU ? `<a class="btn" href="#/lesson/${nextU.id}">Next: ${esc(nextU.title)}</a>` : `<a class="btn" href="#/phrases">Go to the phrasebook</a>`}
      </div>`;
  }
  function wireLesson(id) {
    $$(".player").forEach(wirePlayer);
    const hide = $('[data-act="hide"]');
    if (hide) hide.onclick = () => {
      const on = app.classList.toggle("hide-en");
      hide.setAttribute("aria-pressed", on); hide.textContent = on ? "Show English" : "Hide English";
      $$(".rows li, .script li").forEach(li => li.classList.remove("show"));
    };
    app.onclick = e => {
      const li = e.target.closest(".rows li, .script li");
      if (li && app.classList.contains("hide-en")) li.classList.toggle("show");
    };
    $('[data-act="done"]').onclick = e => {
      const d = store.get("done", {}); d[id] = !d[id]; store.set("done", d);
      e.target.textContent = d[id] ? "Marked as done" : "Mark as done";
      e.target.classList.toggle("primary", !d[id]);
    };
  }

  function viewPhrases(section) {
    return `<div class="wrap"><h1>Phrasebook</h1>
      <p class="lede">Phrases for ten days around Blantyre, plus everything from the lessons. Search in English or Chichewa.</p>
      <div class="search"><label class="sr-only" for="q">Search phrases</label>
        <input id="q" type="search" placeholder="Try “water”, “how much” or “zikomo”" autocomplete="off"></div>
      <nav class="chips" aria-label="Phrasebook sections">${D.phrasebook.map(p => `<a href="#/phrases/${p.id}">${esc(p.title)}</a>`).join("")}</nav>
      <div id="results"></div>
      <p class="small muted">These phrases were added for your trip and aren't in the Peace Corps recordings. Ask someone to say them for you once you arrive; people are usually delighted to help.</p></div>`;
  }
  function wirePhrases(section) {
    const q = $("#q"), out = $("#results");
    const sectionsHTML = () => D.phrasebook.map(p => `<h2 id="pb-${p.id}">${esc(p.title)}</h2>${rowsHTML(p.rows)}`).join("");
    const render = () => {
      const term = norm(q.value.trim());
      if (!term) { out.innerHTML = sectionsHTML(); return; }
      const hits = allItems.filter(it => norm(it.ny).includes(term) || norm(it.en).includes(term) || (it.note && norm(it.note).includes(term)));
      out.innerHTML = hits.length
        ? `<p class="muted small" role="status">${hits.length} ${hits.length === 1 ? "match" : "matches"}</p><ul class="rows">${hits.slice(0, 80).map(it => `<li><span class="ny" lang="ny">${esc(it.ny)}</span><span class="en">${esc(it.en)}</span>${it.note ? `<span class="note">${esc(it.note)}</span>` : ""}<a class="source" href="${it.href}">${esc(it.src)}</a></li>`).join("")}</ul>`
        : `<p class="empty" role="status">Nothing matches “${esc(q.value)}”. Try a shorter word, or the Chichewa spelling.</p>`;
    };
    q.oninput = render; render();
    if (section) { const h = document.getElementById("pb-" + section); if (h) h.scrollIntoView(); }
  }

  /* ---------- practice ---------- */
  function decks() {
    const list = [{ id: "all", name: "Everything" }, { id: "trip", name: "Trip phrasebook (all)" }];
    D.lessons.forEach((l, i) => { if (l.sections.some(s => !s.nodeck)) list.push({ id: l.id, name: `Lesson ${i}: ${l.title}` }); });
    D.dialogues.forEach((d, i) => list.push({ id: d.id, name: `Dialogue ${i + 1}: ${d.title}` }));
    D.phrasebook.forEach(p => list.push({ id: "pb:" + p.id, name: `Phrasebook: ${p.title}` }));
    return list;
  }
  const deckItems = id => id === "all" ? allItems : id === "trip" ? allItems.filter(i => i.trip) : allItems.filter(i => i.deck === id);

  function viewPractice(params) {
    const deck = params.get("deck") || store.get("deck", "l2");
    const mode = params.get("mode") || "cards";
    const dir = store.get("dir", "ny");
    return `<div class="wrap"><h1>Practice</h1>
      <p class="lede">Flashcards bring back the phrases you miss more often. The quiz gives you ten quick questions.</p>
      <div class="tabs" role="group" aria-label="Practice mode">
        <a class="btn" aria-pressed="${mode === "cards"}" href="#/practice?mode=cards&deck=${encodeURIComponent(deck)}">Flashcards</a>
        <a class="btn" aria-pressed="${mode === "quiz"}" href="#/practice?mode=quiz&deck=${encodeURIComponent(deck)}">Quiz</a>
      </div>
      <div class="controls">
        <label>Deck<select id="deck">${decks().map(d => `<option value="${esc(d.id)}" ${d.id === deck ? "selected" : ""}>${esc(d.name)}</option>`).join("")}</select></label>
        <label>Show first<select id="dir"><option value="ny" ${dir === "ny" ? "selected" : ""}>Chichewa</option><option value="en" ${dir === "en" ? "selected" : ""}>English</option></select></label>
      </div>
      <div id="stage"></div></div>`;
  }
  function wirePractice(params) {
    const mode = params.get("mode") || "cards";
    const deckSel = $("#deck"), dirSel = $("#dir"), stage = $("#stage");
    const go = () => { store.set("deck", deckSel.value); store.set("dir", dirSel.value); location.hash = `#/practice?mode=${mode}&deck=${encodeURIComponent(deckSel.value)}`; };
    deckSel.onchange = go; dirSel.onchange = () => { store.set("dir", dirSel.value); start(); };
    const start = () => (mode === "quiz" ? runQuiz : runCards)(deckItems(deckSel.value), dirSel.value, stage);
    store.set("deck", deckSel.value);
    start();
  }

  function runCards(items, dir, stage) {
    const boxes = store.get("boxes", {});
    let last = null;
    const pick = () => {
      const pool = items.filter(i => i !== last);
      const weights = pool.map(i => 1 / Math.pow(2, boxes[i.key] || 0));
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      for (let k = 0; k < pool.length; k++) { r -= weights[k]; if (r <= 0) return pool[k]; }
      return pool[0];
    };
    const learned = () => items.filter(i => (boxes[i.key] || 0) >= 3).length;
    const show = () => {
      const it = pick(); last = it;
      const front = dir === "ny" ? `<p class="prompt" lang="ny">${esc(it.ny)}</p>` : `<p class="prompt en-side">${esc(it.en)}</p>`;
      const back = dir === "ny" ? `<span class="en">${esc(it.en)}</span>` : `<span class="ny" lang="ny">${esc(it.ny)}</span>`;
      stage.innerHTML = `<div class="card" aria-live="polite">${front}<div class="answer" hidden>${back}${it.note ? `<p class="small muted">${esc(it.note)}</p>` : ""}</div>
          <span class="meta">${learned()} of ${items.length} learned</span></div>
        <div class="card-actions"><button class="btn primary" data-a="flip">Show answer</button></div>`;
      $('[data-a="flip"]', stage).onclick = () => {
        $(".answer", stage).hidden = false;
        $(".card-actions", stage).innerHTML = `<button class="btn again" data-a="again">Again</button><button class="btn good" data-a="good">Got it</button>`;
        $('[data-a="good"]', stage).onclick = () => { boxes[it.key] = Math.min(5, (boxes[it.key] || 0) + 1); store.set("boxes", boxes); show(); };
        $('[data-a="again"]', stage).onclick = () => { boxes[it.key] = 0; store.set("boxes", boxes); show(); };
        $('[data-a="good"]', stage).focus();
      };
    };
    show();
  }

  function runQuiz(items, dir, stage) {
    const qs = shuffle(items).slice(0, Math.min(10, items.length));
    let n = 0, score = 0;
    const ask = () => {
      if (n >= qs.length) {
        stage.innerHTML = `<div class="card"><p class="score">${score} / ${qs.length}</p><p>${score === qs.length ? "Zabwino kwambiri! Excellent." : score >= qs.length * .7 ? "Zabwino! Well done." : "Pang'ono pang'ono. Little by little."}</p></div>
          <div class="card-actions"><button class="btn primary" data-a="again">Take another quiz</button></div>`;
        $('[data-a="again"]', stage).onclick = () => runQuiz(items, dir, stage); return;
      }
      const it = qs[n];
      const ans = dir === "ny" ? "en" : "ny";
      const pool = (items.length >= 4 ? items : allItems).filter(o => o[ans] !== it[ans]);
      const opts = shuffle([it].concat(shuffle(pool).slice(0, 3)));
      stage.innerHTML = `<div class="card"><p class="prompt ${dir === "en" ? "en-side" : ""}" ${dir === "ny" ? 'lang="ny"' : ""}>${esc(it[dir])}</p><span class="meta">Question ${n + 1} of ${qs.length}</span></div>
        <div class="choices">${opts.map((o, k) => `<button data-k="${k}" ${ans === "ny" ? 'lang="ny"' : ""}>${esc(o[ans])}</button>`).join("")}</div>
        <p class="sr-only" aria-live="polite" id="feedback"></p>`;
      $$(".choices button", stage).forEach(b => b.onclick = () => {
        const chosen = opts[b.dataset.k], right = chosen === it;
        if (right) score++;
        $$(".choices button", stage).forEach(x => { x.disabled = true; if (opts[x.dataset.k] === it) x.classList.add("right"); });
        if (!right) b.classList.add("wrong");
        $("#feedback").textContent = right ? "Correct" : "Not quite. The answer is " + it[ans];
        const nx = document.createElement("div"); nx.className = "card-actions";
        nx.innerHTML = `<button class="btn primary">${n + 1 < qs.length ? "Next question" : "See score"}</button>`;
        stage.appendChild(nx); nx.firstChild.onclick = () => { n++; ask(); }; nx.firstChild.focus();
      });
    };
    ask();
  }

  /* ---------- plan ---------- */
  function stepDate(i) {
    // Two weeks each for steps 1–8, one week each for 9–10, then review until May.
    const start = new Date(2026, 11, 7);
    const offsets = [0, 14, 28, 42, 56, 70, 84, 98, 112, 119, 126];
    const d = new Date(start); d.setDate(d.getDate() + offsets[i]);
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  function viewPlan() {
    const d = planDone();
    const total = D.plan.reduce((n, s) => n + s.items.length, 0);
    const checked = Object.values(d).filter(Boolean).length;
    return `<div class="wrap"><h1>Study plan</h1>
      <p class="lede">From now until May, at about twenty minutes a few times a week. The dates are a suggestion; move at your own pace.</p>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${checked}" aria-label="Plan progress"><span style="width:${(checked / total) * 100}%"></span></div>
      <p class="small muted">${checked} of ${total} done</p>
      <ol class="plan">${D.plan.map((s, i) => `<li class="${stepComplete(i) ? "complete" : ""}">
        <h2>${esc(s.title)}</h2><span class="when">From ${stepDate(i)}</span>
        <ul>${s.items.map((it, j) => `<li><label><input type="checkbox" data-k="${i}:${j}" ${d[i + ":" + j] ? "checked" : ""}> <span>${esc(it)}</span></label></li>`).join("")}</ul>
        ${s.links.length ? `<p class="small">${s.links.map(id => `<a class="open" href="#/lesson/${id}">Open ${esc(unitById(id).title)}</a>`).join(" ")}</p>` : `<p class="small"><a class="open" href="#/phrases">Open the phrasebook</a></p>`}
      </li>`).join("")}</ol></div>`;
  }
  function wirePlan() {
    $$(".plan input").forEach(cb => cb.onchange = () => {
      const d = planDone(); d[cb.dataset.k] = cb.checked; store.set("plan", d);
      const y = window.scrollY; render(); window.scrollTo(0, y);
    });
  }

  function viewCulture() {
    return `<div class="prose"><h1>Customs</h1>
      <p class="lede">A few phrases plus a few habits go a long way. Malawi calls itself the Warm Heart of Africa, and people will meet your effort more than halfway.</p>
      <h2>Greet first, always</h2>
      <ul>
        <li>Before you ask anyone for anything (directions, a price, a seat), greet them and ask how they are. Skipping the greeting comes across as rude.</li>
        <li>Before noon say <span class="ny" lang="ny">Mwadzuka bwanji?</span> After noon say <span class="ny" lang="ny">Mwaswera bwanji?</span> <span class="ny" lang="ny">Muli bwanji?</span> works at any time.</li>
        <li>Shake hands with your right hand. Lightly holding your right forearm with your left hand while you shake shows extra respect, especially with elders.</li>
        <li>Handshakes are soft and can last through the conversation. Don't pull away quickly.</li>
      </ul>
      <h2>Visiting</h2>
      <ul>
        <li>There's often no knocking. Call <span class="ny" lang="ny">Odi!</span> as you reach the door, and wait for <span class="ny" lang="ny">Lowani!</span> (come in).</li>
        <li>You'll almost always be offered something to eat or drink. Accepting a little is gracious.</li>
        <li>Eat, give and receive with your right hand. Receiving with both hands is extra polite.</li>
        <li>Nsima is eaten by hand: roll a small ball with your right hand, press a dent in it with your thumb, and scoop up the ndiwo.</li>
      </ul>
      <h2>Out and about in Blantyre</h2>
      <ul>
        <li>Chichewa is the language of minibuses and markets. Tell the conductor where you're going (<span class="ny" lang="ny">Ndikufuna kupita ku Limbe</span>) and when to stop (<span class="ny" lang="ny">Nditsika pano</span>).</li>
        <li>Many everyday prices are fixed. Haggle gently, and mostly at craft and curio stalls. A smile and <span class="ny" lang="ny">chepetsani pang'ono</span> beat hard bargaining.</li>
        <li>Children may shout <span class="ny" lang="ny">Azungu!</span> at foreign visitors. It's usually curiosity; a wave and <span class="ny" lang="ny">Boh!</span> goes down well.</li>
        <li><span class="ny" lang="ny">Zikomo</span> works for thank you, excuse me (squeezing past someone) and you're welcome.</li>
        <li>Dress on the modest side, especially outside the city and at churches and mosques.</li>
        <li>The currency is the Malawi kwacha (MK). You'll often hear prices given in English numbers.</li>
      </ul>
      <h2>Respect words</h2>
      <ul>
        <li>Use the mu- form (muli, mwadzuka) with any adult. The u- form is for children and close friends.</li>
        <li>Address an adult woman as <span class="ny" lang="ny">mayi</span> and a man as <span class="ny" lang="ny">bambo</span>, the way you'd say ma'am and sir.</li>
        <li>Putting a- before a name or title (a Susan, abambo) adds respect.</li>
      </ul>
      <p><a href="#/resources">More resources, the original booklet, and offline use</a></p></div>`;
  }

  function viewResources() {
    return `<div class="prose"><h1>Go further</h1>
      <h2>Your Peace Corps materials</h2>
      <ul>
        <li><a href="docs/peace-corps-malawi-chichewa-intro.pdf">An Introduction to the Chichewa Language</a> (PDF, 20 pages). The printed booklet these lessons and recordings come from.</li>
        <li>Learning Chichewa, Books 1 and 2, and the Teacher's Manual (Scotton and Orr, Peace Corps Language Handbook Series, 1980). A full course of about 1,300 pages, free on ERIC: <a href="https://eric.ed.gov/?id=ED206157">Book 1</a>, <a href="https://eric.ed.gov/?id=ED206158">Book 2</a>, <a href="https://eric.ed.gov/?id=ED206159">Teacher's Manual</a>.</li>
      </ul>
      <h2>Online</h2>
      <ul>
        <li><a href="https://www.peacecorps.gov/malawi/stories/12-words-youll-hear-malawi/">12 words you'll hear in Malawi</a>, from a Peace Corps volunteer.</li>
        <li><a href="https://www.chichewadictionary.org/">Chichewa Dictionary</a>: a searchable dictionary with a short beginner course.</li>
        <li><a href="https://omniglot.com/language/phrases/chichewa.htm">Omniglot's Chichewa phrases</a>.</li>
        <li><a href="https://en.wikipedia.org/wiki/Chichewa_tenses">Chichewa tenses</a> on Wikipedia, if you want to see how far the verb system goes.</li>
      </ul>
      <h2>Using this site offline</h2>
      <p>Open the site once on your phone while you have Wi-Fi. It saves the lessons and recordings so they work without data in Malawi. To keep it handy, add it to your home screen (Share, then Add to Home Screen on iPhone; the menu, then Install on Android).</p>
      <h2>Your progress</h2>
      <p>Progress is stored in this browser only. Clearing it resets your plan, lessons and flashcards.</p>
      <button class="btn" id="reset">Clear my progress</button></div>`;
  }
  function wireResources() {
    $("#reset").onclick = () => {
      if (!$("#reset").dataset.armed) { $("#reset").dataset.armed = "1"; $("#reset").textContent = "Tap again to clear everything"; return; }
      ["plan", "done", "boxes", "deck", "dir"].forEach(k => { try { localStorage.removeItem("ny:" + k); } catch (e) {} });
      $("#reset").textContent = "Progress cleared"; delete $("#reset").dataset.armed;
    };
  }

  /* ---------- router ---------- */
  function render() {
    stopAudio();
    app.classList.remove("hide-en"); app.onclick = null;
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const params = new URLSearchParams(qs || "");
    const parts = path.split("/").filter(Boolean);
    const top = parts[0] || "";
    let html, wire = () => {}, title = "Phunzirani Chichewa";
    switch (top) {
      case "": html = viewHome(); break;
      case "lessons": html = viewLessons(); title = "Lessons"; break;
      case "lesson": html = viewLesson(parts[1]); wire = () => unitById(parts[1]) && wireLesson(parts[1]); title = (unitById(parts[1]) || {}).title || "Lesson"; break;
      case "phrases": html = viewPhrases(parts[1]); wire = () => wirePhrases(parts[1]); title = "Phrasebook"; break;
      case "practice": html = viewPractice(params); wire = () => wirePractice(params); title = "Practice"; break;
      case "plan": html = viewPlan(); wire = wirePlan; title = "Study plan"; break;
      case "culture": html = viewCulture(); title = "Customs"; break;
      case "resources": html = viewResources(); wire = wireResources; title = "Go further"; break;
      default: html = `<h1>Page not found</h1><p><a href="#/">Go to the home page</a></p>`;
    }
    app.innerHTML = html; wire();
    document.title = title === "Phunzirani Chichewa" ? "Phunzirani Chichewa — Learn Chichewa" : title + " · Phunzirani Chichewa";
    const navKey = { "": "home", lessons: "learn", lesson: "learn", phrases: "phrases", practice: "practice", plan: "plan", culture: "more", resources: "more" }[top];
    $$(".nav a").forEach(a => a.dataset.nav === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    if (!(top === "phrases" && parts[1])) window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);
  render();

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
