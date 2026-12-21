"use strict";

/* ══════════════════════════════════════════════════════════════
   B1 Grammar Trainer — логика приложения
   Прогресс: localStorage + запись в файл через нативный мост
   (window.webkit.messageHandlers.save), если приложение в WKWebView.
   ══════════════════════════════════════════════════════════════ */

const KEY = "b1trainer.state.v1";
let saveTimer = null;

function blankState() {
  return { v: 1, created: new Date().toISOString(), totals: { a: 0, c: 0 }, items: {}, lessons: {}, days: [], lastLesson: null, words: {}, homework: {}, uploads: [] };
}

function loadState() {
  let raw = null;
  if (typeof window.__SAVED_STATE__ === "string" && window.__SAVED_STATE__) raw = window.__SAVED_STATE__;
  else { try { raw = window.localStorage.getItem(KEY); } catch (e) { raw = null; } }
  let s = null;
  if (raw) { try { s = JSON.parse(raw); } catch (e) { s = null; } }
  const b = blankState();
  if (!s || typeof s !== "object") return b;
  return Object.assign(b, s, {
    totals: Object.assign({}, b.totals, s.totals || {}),
    items: s.items || {},
    lessons: s.lessons || {},
    days: Array.isArray(s.days) ? s.days : []
  });
}

const $view = document.getElementById("view");
const $nav = document.getElementById("nav");
const $foot = document.getElementById("sideFoot");
const $toast = document.getElementById("toast");

const LESSONS = COURSE.lessons;
const CORE = LESSONS.filter(l => !l.cheat && !l.hw);
const totalLessons = CORE.length;

const ITEMS = new Map();
LESSONS.forEach(L => (L.items || []).forEach((it, i) => ITEMS.set(L.id + "#" + i, { lessonId: L.id, idx: i, item: it })));

let state = loadState();
let route = { name: "today" };
let sess = null;
let ruleOpen = false;

/* ─────────────── утилиты ─────────────── */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'")
  .replace(/[.,!?;:"«»“”()]/g, " ").replace(/\s+/g, " ").trim();

const pad2 = n => String(n).padStart(2, "0");
const dayKey = d => d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
function daysAgo(n) { const d = new Date(); d.setDate(d.getDate() - n); return d; }
function dateRu() {
  return new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" });
}
function showToast(msg) {
  $toast.textContent = msg;
  $toast.classList.add("on");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => $toast.classList.remove("on"), 2200);
}

/* ─────────────── состояние и прогресс ─────────────── */
function save() {
  state.v = 1;
  const raw = JSON.stringify(state);
  try { window.localStorage.setItem(KEY, raw); } catch (e) { /* файловое хранилище без localStorage */ }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { window.webkit.messageHandlers.save.postMessage(raw); } catch (e) { /* вне приложения */ }
  }, 100);
}

function markToday() {
  const k = dayKey(new Date());
  if (state.days.indexOf(k) === -1) {
    state.days.push(k);
    if (state.days.length > 400) state.days = state.days.slice(-400);
  }
}

const lessonById = id => LESSONS.find(l => l.id === id);
const meta = id => state.lessons[id] || null;
const isDone = id => { const m = meta(id); return !!(m && m.done); };
const doneCount = () => CORE.filter(l => isDone(l.id)).length;
const currentLesson = () => CORE.find(l => !isDone(l.id)) || null;
const accuracy = () => (state.totals.a ? state.totals.c / state.totals.a : 0);

function mistakeKeys() {
  return Object.keys(state.items)
    .filter(k => { const r = state.items[k]; return r && r.w > 0 && r.r < 2; })
    .sort((a, b) => (state.items[b].last || 0) - (state.items[a].last || 0));
}

function streak() {
  const set = new Set(state.days);
  let d = new Date();
  if (!set.has(dayKey(d))) { d = daysAgo(1); if (!set.has(dayKey(d))) return 0; }
  let n = 0;
  while (set.has(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ─────────────── каркас ─────────────── */
function renderSide() {
  const mk = mistakeKeys().length;
  const active = (route.name === "lesson" || route.name === "cheat") ? "program"
    : (route.name === "topic" || route.name === "method" || route.name === "wordssess") ? "words"
    : (route.name === "hwset" || route.name === "hwexport") ? "homework"
    : route.name;
  const nav = [["today", "Сегодня", "📅"], ["words", "Слова", "🔤"], ["homework", "Домашка", "📝"], ["program", "Программа", "📚"], ["mistakes", "Ошибки", "🔁"], ["stats", "Статистика", "📊"]];
  $nav.innerHTML = nav.map(([k, label, ic]) =>
    `<button class="nav-item ${active === k ? "on" : ""}" data-act="go" data-view="${k}">
       <span class="ic">${ic}</span>${label}${k === "mistakes" && mk ? `<span class="badge">${mk}</span>` : ""}
     </button>`).join("");
  const d = doneCount(), pct = Math.round(d / totalLessons * 100);
  $foot.innerHTML = `<div class="module-mini">
    <div class="mm-top"><span>Текущий модуль</span><span>${d}/${totalLessons}</span></div>
    <div class="mm-name">Инфинитивы и -ing</div>
    <div class="bar"><i style="width:${pct}%"></i></div>
  </div>`;
}

function render(keepScroll) {
  const st = $view.scrollTop;
  renderSide();
  const r = route.name;
  if (r === "program") $view.innerHTML = viewProgram();
  else if (r === "mistakes") $view.innerHTML = viewMistakes();
  else if (r === "stats") $view.innerHTML = viewStats();
  else if (r === "cheat") $view.innerHTML = viewCheat();
  else if (r === "words" || r === "wordssess" || r === "method" || r === "topic") {
    $view.innerHTML = (typeof wView === "function") ? wView(r) : viewToday();
  }
  else if (r === "homework" || r === "hwset" || r === "hwexport") {
    $view.innerHTML = (typeof hwView === "function") ? hwView(r) : viewToday();
  }
  else if (r === "lesson") $view.innerHTML = viewLesson();
  else $view.innerHTML = viewToday();

  const inp = $view.querySelector("#ans");
  if (inp && !inp.disabled) {
    inp.focus();
    try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
  }
  $view.scrollTop = keepScroll ? st : 0;
}

/* ─────────────── экран «Сегодня» ─────────────── */
function viewToday() {
  const cur = currentLesson();
  const mk = mistakeKeys().length;
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const wDue = (typeof wDueList === "function") ? wDueList().length : 0;
  const wRoom = (typeof wNewToday === "function") ? Math.max(0, WORD_DAILY_NEW - wNewToday()) : 0;
  const idx = cur ? CORE.indexOf(cur) : -1;
  const next = idx >= 0 ? CORE.slice(idx + 1, idx + 4) : [];

  return `<div class="wrap">
    <div class="eyebrow">${esc(dateRu())}</div>
    <h1>Продолжаем инфинитивы</h1>
    <p class="lead">Уровень B1 · сейчас блок «Инфинитивы» · пройдено ${doneCount()} из ${totalLessons} уроков</p>

    ${cur ? `<div class="hero mt">
      <div class="lesson-no">УРОК ${cur.n}</div>
      <h2>${esc(cur.title)}</h2>
      <p>${esc(cur.goal)}</p>
      <div class="row">
        <button class="btn primary" data-act="start" data-lesson="${cur.id}">
          ${meta(cur.id) && meta(cur.id).tries ? "Продолжить" : "Начать урок"} →
        </button>
        ${mk ? `<button class="btn ghost" data-act="review">Повторить ошибки (${mk})</button>` : ""}
      </div>
    </div>` : `<div class="hero mt">
      <div class="lesson-no">БЛОК ПРОЙДЕН</div>
      <h2>Инфинитивы закрыты</h2>
      <p>Все ${totalLessons} уроков блока пройдены. Ошибки возвращаются на повторение, пока не ответите верно дважды.</p>
      <div class="row">
        <button class="btn primary" data-act="go" data-view="program">Смотреть программу →</button>
        ${mk ? `<button class="btn ghost" data-act="review">Повторить ошибки (${mk})</button>` : ""}
      </div>
    </div>`}

    <div class="tiles">
      <div class="tile"><div class="v">${streak()}</div><div class="k">дней подряд</div></div>
      <div class="tile"><div class="v">${Math.round(accuracy() * 100)}%</div><div class="k">точность ответов</div></div>
      <div class="tile"><div class="v">${state.totals.a}</div><div class="k">заданий выполнено</div></div>
    </div>
    <p class="small muted" style="margin-top:12px">${window.matchMedia("(hover: none)").matches ? "Нажмите и удерживайте английское слово — появится кнопка «RU · перевести»." : "Выделите мышью английское слово или фразу — рядом появится кнопка «RU · перевести»."}</p>

    ${(wDue || wRoom) ? `<div class="sec-head"><h3>Слова</h3><span class="small muted">${wDue ? "к повторению " + wDue : "новых " + wRoom}</span></div>
      <div class="list"><button class="lrow" data-act="wstart">
        <div class="num">🔤</div>
        <div class="lt"><div class="t">${wDue ? "Повторить " + wDue + " " + wPlural(wDue, "слово", "слова", "слов") : "Выучить " + Math.min(wRoom, 8) + " новых слов"}</div>
        <div class="s">${wDue ? "Интервал пересчитается после ответа" : "Около пяти минут"}</div></div>
        <div class="chev">›</div></button></div>` : ""}

    ${next.length ? `<div class="sec-head"><h3>Дальше в блоке</h3></div>
      <div class="list">${next.map(lessonRow).join("")}</div>` : ""}

    ${typeof HOMEWORK !== "undefined" && HOMEWORK.length ? `<div class="sec-head"><h3>Домашка</h3><span class="small muted">${HOMEWORK.length} ${HOMEWORK.length === 1 ? "лист" : "листа"}</span></div>
      <div class="list"><button class="lrow" data-act="hwopen" data-id="${HOMEWORK[HOMEWORK.length-1].id}">
        <div class="num">📝</div>
        <div class="lt"><div class="t">${esc(HOMEWORK[HOMEWORK.length-1].title)}</div>
        <div class="s">письменно ${hwAnswered(HOMEWORK[HOMEWORK.length-1].id)} из ${HOMEWORK[HOMEWORK.length-1].writing.length}</div></div>
        <div class="chev">›</div></button></div>` : ""}

    <div class="sec-head"><h3>Совет дня</h3></div>
    <div class="tcard" style="margin-top:0"><p style="margin-top:0">${esc(tip)}</p></div>
  </div>`;
}

function lessonRow(L) {
  const m = meta(L.id);
  const done = !!(m && m.done);
  const cur = currentLesson();
  const isCur = !!(cur && cur.id === L.id);
  const sub = L.cheat ? "Все правила блока на одной странице" : esc(L.goal);
  return `<button class="lrow ${done ? "done" : ""} ${isCur ? "current" : ""}" data-act="${L.cheat ? "cheat" : "start"}" data-lesson="${L.id}">
    <div class="num">${done ? "✓" : (L.cheat ? "≡" : L.n)}</div>
    <div class="lt"><div class="t">${esc(L.title)}</div><div class="s">${sub}</div></div>
    ${m && m.best ? `<div class="score">${m.best}%</div>` : ""}
    <div class="chev">›</div>
  </button>`;
}

/* ─────────────── экран «Программа» ─────────────── */
function viewProgram() {
  const pct = Math.round(doneCount() / totalLessons * 100);
  const cheat = LESSONS.find(l => l.cheat);
  return `<div class="wide">
    <div class="eyebrow">CEFR B1</div>
    <h1>Программа</h1>
    <p class="lead">Блок «Инфинитивы» — 8 уроков и итоговый тест. Дальше идут остальные темы B1 по порядку.</p>

    <div class="sec-head"><h3>Блок 1 · Инфинитивы</h3><span class="small muted">${pct}%</span></div>
    <div class="bar" style="margin:-4px 0 12px"><i style="width:${pct}%"></i></div>
    <div class="list">${CORE.map(lessonRow).join("")}</div>
    ${cheat ? `<div class="list" style="margin-top:10px">${lessonRow(cheat)}</div>` : ""}

    <div class="sec-head"><h3>Дальше по программе</h3><span class="small muted">откроется после блока</span></div>
    <div class="list">${ROADMAP.map(r => `<div class="lrow locked" style="cursor:default">
      <div class="num">○</div>
      <div class="lt"><div class="t">${esc(r.title)}</div><div class="s">${esc(r.desc)}</div></div>
      <span class="tag">${esc(r.tag)}</span></div>`).join("")}</div>

    <p class="small muted" style="margin-top:16px;line-height:1.6">Набор тем совпадает с типовыми силлабусами B1 (gerunds &amp; infinitives, conditionals 1–2, reported speech, passive, relative clauses, quantifiers). Каждый следующий блок добавляется, когда закрыт предыдущий.</p>
  </div>`;
}

/* ─────────────── ошибки ─────────────── */
function itemPreview(it) {
  if (it.t === "choice" || it.t === "gap") return it.q.replace("___", "…");
  if (it.t === "order") return it.words.join(" ");
  return it.q;
}
function correctOf(it) {
  if (it.t === "choice") return it.opts[it.a];
  if (it.t === "judge") return it.a ? "предложение верное" : "в предложении есть ошибка";
  if (it.t === "sort") return it.cats[it.a];
  if (it.t === "multi") return it.a.map(i => it.opts[i]).join("; ");
  if (it.t === "order") return it.a;
  return it.a[0];
}

function givenText(it, given) {
  if (it.t === "choice") return it.opts[Number(given)] || String(given);
  if (it.t === "judge") return String(given) === "true" ? "предложение верное" : "есть ошибка";
  if (it.t === "sort") return it.cats[Number(given)] || String(given);
  if (it.t === "multi") return String(given).split(",").filter(x => x !== "").map(i => it.opts[Number(i)]).join("; ");
  return String(given);
}

function viewMistakes() {
  const keys = mistakeKeys();
  if (!keys.length) {
    return `<div class="wrap">
      <div class="eyebrow">Повторение</div>
      <h1>Мои ошибки</h1>
      <p class="lead">Здесь собираются задания, где вы ошиблись. Каждое уходит после двух верных ответов.</p>
      <div class="empty"><b>Ошибок нет</b>Либо вы ещё не начинали, либо всё закрыто. Следующие задания появятся сами.</div>
    </div>`;
  }
  return `<div class="wrap">
    <div class="eyebrow">Повторение</div>
    <h1>Мои ошибки</h1>
    <p class="lead">${keys.length} ${keys.length === 1 ? "задание ждёт" : "заданий ждут"} повторения. Верный ответ приближает задание к выходу из списка.</p>
    <div class="row mt">
      <button class="btn primary" data-act="review">Тренировать (${keys.length}) →</button>
    </div>
    <div class="list" style="margin-top:20px">
      ${keys.map(k => {
        const e = ITEMS.get(k);
        if (!e) return "";
        const L = lessonById(e.lessonId);
        return `<div class="lrow" style="cursor:default">
          <div class="num">✕</div>
          <div class="lt">
            <div class="t">${esc(itemPreview(e.item))}</div>
            <div class="s">${esc(L ? L.title : "")} · верно: ${esc(correctOf(e.item))}</div>
          </div>
          <div class="score">${state.items[k].w}×</div>
        </div>`;
      }).join("")}
    </div>
  </div>`;
}

/* ─────────────── статистика ─────────────── */
function viewStats() {
  const acc = Math.round(accuracy() * 100);
  const grid = [];
  for (let i = 13; i >= 0; i--) {
    const k = dayKey(daysAgo(i));
    grid.push(`<div class="day ${state.days.indexOf(k) !== -1 ? "on" : ""}" title="${k}"></div>`);
  }
  const bars = CORE.map(L => {
    const m = meta(L.id);
    const v = m && m.best ? m.best : 0;
    return `<div class="lb"><div class="nm">${esc(L.title)}</div><div class="val">${v ? v + "%" : "—"}</div>
      <div class="track"><i style="width:${v}%"></i></div></div>`;
  }).join("");

  return `<div class="wide">
    <div class="eyebrow">Прогресс</div>
    <h1>Статистика</h1>
    <div class="tiles four">
      <div class="tile"><div class="v">${state.totals.a}</div><div class="k">ответов</div></div>
      <div class="tile"><div class="v">${acc}%</div><div class="k">точность</div></div>
      <div class="tile"><div class="v">${streak()}</div><div class="k">дней подряд</div></div>
      <div class="tile"><div class="v">${doneCount()}/${totalLessons}</div><div class="k">уроков</div></div>
    </div>

    <div class="sec-head"><h3>Словарь</h3><span class="small muted">${typeof WORDS !== "undefined" ? WORDS.length + " слов в банке" : ""}</span></div>
    <div class="tiles three">
      <div class="tile"><div class="v">${typeof wInWork === "function" ? wInWork() : 0}</div><div class="k">в работе</div></div>
      <div class="tile"><div class="v">${typeof wDueList === "function" ? wDueList().length : 0}</div><div class="k">ждут повторения</div></div>
      <div class="tile"><div class="v">${typeof wLearned === "function" ? wLearned() : 0}</div><div class="k">закреплено</div></div>
    </div>

    <div class="sec-head"><h3>Последние 14 дней</h3><span class="small muted">занятия</span></div>
    <div class="day-grid">${grid.join("")}</div>

    <div class="sec-head"><h3>Лучший результат по урокам</h3></div>
    <div class="lesson-bars" style="margin-top:0">${bars}</div>

    <div class="sec-head"><h3>Синхронизация</h3><span class="small muted" id="syncstatus">${syncStatus()}</span></div>
    <div class="tcard" style="margin-top:0">
      ${syncBase() ? `
        ${syncCode() ? `
          <p style="margin-top:0">Код связывает устройства: введите его на телефоне (или наоборот) — и прогресс станет общим.</p>
          <div class="synccode">${esc(syncCode())}</div>
          <div class="row" style="margin-top:12px;flex-wrap:wrap">
            <button class="btn primary" data-act="syncnow">Синхронизировать</button>
            <button class="btn ghost" data-act="synccopy">Скопировать код</button>
          </div>` : `
          <p style="margin-top:0">Создайте код на этом устройстве или введите код, созданный на другом.</p>
          <div class="row" style="margin-top:12px"><button class="btn primary" data-act="synccreate">Создать код синхронизации</button></div>`}
        <div class="row" style="margin-top:12px;flex-wrap:wrap">
          <input class="input" id="synccode" placeholder="Код с другого устройства" style="max-width:210px;padding:9px 12px;font-size:13px">
          <button class="btn ghost" data-act="syncjoin">Подключиться</button>
        </div>` : `
        <p style="margin-top:0">Сервер синхронизации не настроен: приложение пока живёт только на этом устройстве.</p>`}
    </div>

    <div class="sec-head"><h3>Данные</h3></div>
    <p class="small muted">Уроки и прогресс хранятся только на этом Mac, в файле Application Support / B1Trainer / progress.json. В интернет уходит единственное — текст, который вы сами выделили для перевода; переводы кэшируются, повторный запрос уже не нужен.</p>
    <div class="row" style="margin-top:12px;flex-wrap:wrap">
      <button class="btn ghost" data-act="stexport">Скачать копию прогресса</button>
      <label class="btn ghost" style="cursor:pointer">Загрузить копию
        <input type="file" id="statefile" accept="application/json,.json" hidden>
      </label>
      <button class="btn quiet" data-act="reset" style="font-size:12px">Сбросить прогресс…</button>
    </div>
    ${(typeof SYNC_BASE !== "undefined" && SYNC_BASE) ? "" : `<p class="small muted" style="margin-top:10px">Обмен между устройствами: копия прогресса переносит всё сразу — сохраните файл здесь и загрузите его на другом устройстве.</p>`}
  </div>`;
}

/* ─────────────── шпаргалка ─────────────── */
function viewCheat() {
  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="program">‹ Программа</button>
      <span class="spacer"></span><span>Справочник</span>
    </div>
    <h1 style="margin-top:16px">Инфинитив: всё в одном месте</h1>
    <p class="lead">Держите страницу открытой, когда делаете задания — это не шпаргалка на тест, а карта правил.</p>
    ${CHEATSHEET.map(b => `<div class="cs-block">
      <div class="hd">${esc(b.h)}</div>
      ${b.rows.map(r => `<div class="cs-row"><div class="l">${esc(r[0])}</div><div class="r">${esc(r[1])}</div></div>`).join("")}
    </div>`).join("")}
    <div class="row" style="margin-top:20px">
      <button class="btn primary" data-act="start" data-lesson="inf9">Пройти итоговый тест →</button>
    </div>
  </div>`;
}

/* ─────────────── урок ─────────────── */
function startLesson(id, onlyWrong) {
  const L = lessonById(id);
  if (!L || !L.items || !L.items.length) return;
  let items = L.items.map((it, i) => ({ key: id + "#" + i, it, lessonId: id }));
  if (onlyWrong) items = items.filter(x => wrongKey(x.key));
  if (!items.length) { showToast("Нечего повторять"); return; }
  sess = {
    mode: "lesson", lessonId: id, items, pos: 0, correct: 0, wrong: [],
    phase: (L.theory && L.theory.length && !onlyWrong) ? "theory" : "quiz",
    resp: null, picked: [], multi: [], draft: ""
  };
  route = { name: "lesson" };
  ruleOpen = false;
  render();
}

function wrongKey(k) {
  const r = state.items[k];
  return !!(r && r.w > 0 && r.r < 2);
}

function startReview() {
  const keys = mistakeKeys().slice(0, 20);
  if (!keys.length) { showToast("Ошибок нет"); return; }
  const items = keys.map(k => { const e = ITEMS.get(k); return e ? { key: k, it: e.item, lessonId: e.lessonId } : null; }).filter(Boolean);
  if (!items.length) return;
  sess = { mode: "review", lessonId: null, items, pos: 0, correct: 0, wrong: [], phase: "quiz", resp: null, picked: [], multi: [], draft: "" };
  route = { name: "lesson" };
  ruleOpen = false;
  render();
}

function viewLesson() {
  if (!sess) { route = { name: "program" }; return viewProgram(); }
  const L = sess.lessonId ? lessonById(sess.lessonId) : null;
  const isReview = sess.mode === "review";
  const head = `<div class="head-row">
      <button class="back" data-act="go" data-view="program">‹ Программа</button>
      <span class="spacer"></span>
      <span>${isReview ? "Повторение · " + sess.items.length : (L ? "Урок " + L.n + " · " + sess.items.length + " заданий" : "")}</span>
    </div>`;

  const overlay = (ruleOpen && L && L.theory && L.theory.length) ? ruleOverlayHtml(L) : "";
  if (sess.phase === "theory") return `<div class="wrap">${head}${theoryHtml(L)}${overlay}</div>`;
  if (sess.phase === "result") return `<div class="wrap">${head}${resultHtml()}${overlay}</div>`;
  return `<div class="wrap">${head}${quizHtml(L)}${overlay}</div>`;
}

function theoryHtml(L) {
  return `<div style="margin-top:16px">
    <div class="eyebrow">Урок ${L.n} · теория</div>
    <h1 style="font-size:24px">${esc(L.title)}</h1>
    <p class="lead">${esc(L.goal)}</p>
    ${L.theory.map(t => `<div class="tcard">
      <h4><span class="dot"></span>${esc(t.h)}</h4>
      <p>${esc(t.p)}</p>
      ${(t.ex || []).map(e => `<div class="ex"><div class="e"><span class="en">${esc(e[0])}</span><span class="ru">${esc(e[1])}</span></div></div>`).join("")}
    </div>`).join("")}
    ${algoHtml(L)}
    <div class="row" style="margin-top:20px">
      <button class="btn primary" data-act="begin">Перейти к заданиям (${L.items.length}) →</button>
    </div>
  </div>`;
}

function algoHtml(L) {
  if (!L || !L.algorithm || !L.algorithm.length) return "";
  return `<div class="algo">
    <div class="algo-head">Как решать задание</div>
    <ol>${L.algorithm.map(s => `<li>${esc(s)}</li>`).join("")}</ol>
  </div>`;
}

function ruleOverlayHtml(L) {
  return `<div class="overlay" data-act="close-rule">
    <div class="overlay-card">
      <div class="ov-head">
        <div><div class="eyebrow">Правило · урок ${L.n}</div><div class="ov-title">${esc(L.title)}</div></div>
        <button class="sc-close" data-act="close-rule" aria-label="Закрыть">✕</button>
      </div>
      <div class="ov-body">
        ${L.theory.map(t => `<div class="tcard" style="margin-top:10px">
          <h4><span class="dot"></span>${esc(t.h)}</h4>
          <p>${esc(t.p)}</p>
          ${(t.ex || []).map(e => `<div class="ex"><div class="e"><span class="en">${esc(e[0])}</span><span class="ru">${esc(e[1])}</span></div></div>`).join("")}
        </div>`).join("")}
        ${algoHtml(L)}
      </div>
    </div>
  </div>`;
}

function quizHtml(L) {
  const cur = sess.items[sess.pos];
  const it = cur.it;
  const r = sess.resp;
  const pct = Math.round(sess.pos / sess.items.length * 100);
  const typeLabel = {
    choice: "Выберите вариант", gap: "Впишите форму", transform: "Переделайте",
    error: "Исправьте ошибку", order: "Соберите предложение",
    translate: "Переведите на английский", judge: "Верно или есть ошибка?",
    sort: "К какой схеме относится?", multi: "Отметьте все верные"
  }[it.t] || "Задание";

  let body = "";
  if (it.t === "judge") {
    const mk = (i, label, val) => {
      let cls = "opt";
      if (r && r.answered) {
        if (val === it.a) cls += " good";
        else if (String(val) === String(r.given)) cls += " bad";
      }
      return `<button class="${cls}" data-act="judge" data-v="${val}" ${r && r.answered ? "disabled" : ""}>
        <span class="k">${i}</span><span>${label}</span></button>`;
    };
    body = `<div class="options">${mk(1, "✓ Предложение верное", "true")}${mk(2, "✗ Есть ошибка", "false")}</div>`;
  } else if (it.t === "sort") {
    body = `<div class="options">${it.cats.map((c, i) => {
      let cls = "opt";
      if (r && r.answered) {
        if (i === it.a) cls += " good";
        else if (String(i) === String(r.given)) cls += " bad";
      }
      return `<button class="${cls}" data-act="sort" data-i="${i}" ${r && r.answered ? "disabled" : ""}>
        <span class="k">${i + 1}</span><span>${esc(c)}</span></button>`;
    }).join("")}</div>`;
  } else if (it.t === "multi") {
    const sel = (sess.multi || []).map(Number);
    body = `<div class="options">${it.opts.map((o, i) => {
      let cls = "opt";
      if (r && r.answered) {
        if (it.a.indexOf(i) !== -1) cls += " good";
        else if (sel.indexOf(i) !== -1) cls += " bad";
      } else if (sel.indexOf(i) !== -1) cls += " sel";
      return `<button class="${cls}" data-act="multi" data-i="${i}" ${r && r.answered ? "disabled" : ""}>
        <span class="k">${String.fromCharCode(65 + i)}</span><span>${esc(o)}</span></button>`;
    }).join("")}</div>
    ${(!r || !r.answered) ? `<div class="answer"><button class="btn primary" data-act="check" ${sel.length ? "" : "disabled"}>Проверить</button></div>` : ""}`;
  } else if (it.t === "choice") {
    body = `<div class="options">${it.opts.map((o, i) => {
      let cls = "opt";
      if (r && r.answered) {
        if (i === it.a) cls += " good";
        else if (String(i) === String(r.given)) cls += " bad";
      }
      return `<button class="${cls}" data-act="opt" data-i="${i}" ${r && r.answered ? "disabled" : ""}>
        <span class="k">${i + 1}</span><span>${esc(o)}</span></button>`;
    }).join("")}</div>`;
  } else if (it.t === "order") {
    const picked = sess.picked || [];
    const used = new Set(picked);
    const doneAll = picked.length === it.words.length;
    body = `<div class="slot">${picked.length
      ? picked.map((wi, pi) => `<button class="chip" data-act="unpick" data-i="${pi}" ${r && r.answered ? "disabled" : ""}>${esc(it.words[wi])}</button>`).join("")
      : `<span class="ph">Нажимайте слова в нужном порядке…</span>`}</div>
      <div class="bank">${it.words.map((w, i) => `<button class="chip ${used.has(i) ? "used" : ""}" data-act="word" data-i="${i}" ${r && r.answered ? "disabled" : ""}>${esc(w)}</button>`).join("")}</div>
      ${(!r || !r.answered) ? `<div class="answer"><button class="btn primary" data-act="check" ${doneAll ? "" : "disabled"}>Проверить</button></div>` : ""}`;
  } else {
    body = `<div class="answer">
      <input class="input" id="ans" placeholder="${it.t === "error" ? "исправленное предложение" : it.t === "translate" ? "английский вариант" : "ответ"}"
        value="${r && r.given ? esc(r.given) : esc(sess.draft || "")}" ${r && r.answered ? "disabled" : ""}
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
      ${(!r || !r.answered) ? `<button class="btn primary" data-act="check">Проверить</button>` : ""}
    </div>`;
  }

  let qHtml;
  if (it.t === "translate") {
    qHtml = `<div class="qtext" style="font-size:18px">«${esc(it.q)}»</div>
      <div class="qhint">Напишите по-английски. Регистр и точка в конце не важны.</div>`;
  } else if (it.t === "judge") {
    qHtml = `<div class="qtext" style="font-size:18px">${esc(it.q)}</div>
      <div class="qhint">Проверьте грамматику: всё ли на месте?</div>`;
  } else if (it.t === "sort") {
    qHtml = `<div class="qtext" style="font-size:18px">${esc(it.q)}</div>
      <div class="qhint">Определите, по какой схеме построено предложение.</div>`;
  } else if (it.t === "multi") {
    qHtml = `<div class="qtext" style="font-size:18px">${esc(it.q)}</div>
      <div class="qhint">Верных вариантов может быть несколько.</div>`;
  } else if (it.t === "choice" || it.t === "gap") {
    qHtml = `<div class="qtext">${esc(it.q).replace("___", `<span class="blank"></span>`)}</div>
       ${it.hint ? `<div class="qhint">${esc(it.hint)}</div>` : ""}`;
  } else if (it.t === "order") {
    qHtml = `<div class="qtext" style="font-size:17px">${esc(it.ru || "")}</div>
       <div class="qhint">Соберите английское предложение из слов ниже — в правильном порядке.</div>`;
  } else {
    qHtml = `<div class="qtext" style="font-size:17px">${esc(it.q || "")}</div>`;
  }

  return `<div style="margin-top:12px">
    <div class="progress-line">
      <span class="pn">${sess.pos + 1} / ${sess.items.length}</span>
      <div class="bar"><i style="width:${pct}%"></i></div>
      ${L && L.theory && L.theory.length ? `<button class="rule-link" data-act="rule">Правило</button>` : ""}
    </div>
    <div class="qcard">
      <div class="qtype">${typeLabel}</div>
      ${qHtml}
      ${body}
    </div>
    ${feedbackHtml(it, r)}
  </div>`;
}

function feedbackHtml(it, r) {
  if (!r || !r.answered) return "";
  const ok = r.ok;
  const given = ok ? "" : givenText(it, r.given);
  const showGiven = !ok && given && norm(given) !== norm(r.correctText);
  const L = sess.lessonId ? lessonById(sess.lessonId) : null;
  const hasRule = !!(L && L.theory && L.theory.length);
  return `<div class="fb ${ok ? "ok" : "no"}">
    <div class="head">${ok ? "✓ Верно" : "✕ Мимо"}</div>
    ${it.rule ? `<div class="fbrule">${esc(it.rule)}</div>` : ""}
    ${ok ? "" : `<div class="corr">Правильно: <b>${esc(r.correctText)}</b></div>`}
    ${showGiven ? `<div class="given">Вы ответили: ${esc(given)}</div>` : ""}
    <div class="why">${esc(it.why)}</div>
    <div class="next">
      ${hasRule ? `<button class="btn ghost" data-act="rule" style="margin-right:auto">Открыть правило</button>` : ""}
      <button class="btn primary" data-act="next">
        ${sess.pos + 1 >= sess.items.length ? "Результат" : "Дальше"} <span style="opacity:.55">↵</span>
      </button>
    </div>
  </div>`;
}

function resultHtml() {
  const pct = sess.pct || 0;
  const total = sess.items.length;
  const color = pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--warn)" : "var(--bad)";
  const title = sess.mode === "review" ? "Повторение" : (sess.lessonId ? lessonById(sess.lessonId).title : "");
  const msg = pct >= 90 ? "Отлично, правило держится." : pct >= 60 ? "Нормально — ошибки ушли в повторение." : "Пока шатко: пересмотрите теорию и пройдите снова.";
  const wrong = sess.wrong || [];
  const nextL = (!sess.mode || sess.mode === "lesson") && sess.lessonId
    ? nextLessonAfter(sess.lessonId) : null;

  return `<div class="result">
    <div class="ring" style="--p:${pct};--ring-c:${color}"><b>${pct}<small>%</small></b></div>
    <h2>${esc(title)}</h2>
    <p>${sess.correct} из ${total} верно · ${msg}</p>
    <div class="row">
      ${wrong.length ? `<button class="btn primary" data-act="retry">Повторить ошибки (${wrong.length})</button>` : ""}
      ${nextL ? `<button class="btn ${wrong.length ? "ghost" : "primary"}" data-act="start" data-lesson="${nextL.id}">Следующий урок →</button>` : ""}
      <button class="btn ghost" data-act="go" data-view="program">К программе</button>
    </div>
    ${wrong.length ? `<div class="mistakes">${wrong.map(w => `<div class="mi">
      <div class="bad-line">${esc(itemPreview(w.it))}</div>
      <div class="good-line">${esc(correctOf(w.it))}</div></div>`).join("")}</div>` : ""}
  </div>`;
}

function nextLessonAfter(id) {
  const i = CORE.findIndex(l => l.id === id);
  if (i < 0) return null;
  for (let j = i + 1; j < CORE.length; j++) if (!isDone(CORE[j].id)) return CORE[j];
  return null;
}

/* ─────────────── проверка ответа ─────────────── */
function check(given) {
  if (!sess || sess.phase !== "quiz" || sess.resp) return;
  const cur = sess.items[sess.pos];
  const it = cur.it;
  let ok = false, correctText = "";

  if (it.t === "choice") {
    ok = Number(given) === it.a;
    correctText = it.opts[it.a];
  } else if (it.t === "judge") {
    ok = (String(given) === "true") === it.a;
    correctText = it.a ? "Предложение верное" : "В предложении есть ошибка";
  } else if (it.t === "sort") {
    ok = Number(given) === it.a;
    correctText = it.cats[it.a];
  } else if (it.t === "multi") {
    const sel = String(given).split(",").filter(x => x !== "").map(Number).sort((a, b) => a - b);
    const ans = it.a.slice().sort((a, b) => a - b);
    ok = sel.length === ans.length && sel.every((v, i) => v === ans[i]);
    correctText = it.a.map(i => it.opts[i]).join("; ");
  } else if (it.t === "order") {
    ok = norm(given) === norm(it.a);
    correctText = it.a;
  } else {
    ok = it.a.some(x => norm(x) === norm(given));
    correctText = it.a[0];
  }

  sess.resp = { answered: true, ok, given: String(given), correctText };
  if (ok) sess.correct++; else sess.wrong.push(cur);

  state.totals.a++;
  if (ok) state.totals.c++;

  const rec = state.items[cur.key] || { w: 0, r: 0, last: 0 };
  if (ok) rec.r++; else rec.w++;
  rec.last = Date.now();
  if (rec.w > 0 && rec.r >= 2) delete state.items[cur.key];
  else state.items[cur.key] = rec;

  markToday();
  save();
  render(true);
}

function doCheck() {
  if (!sess || sess.phase !== "quiz" || sess.resp) return;
  const it = sess.items[sess.pos].it;
  let given = "";
  if (it.t === "choice") return;
  if (it.t === "order") {
    const picked = sess.picked || [];
    if (picked.length !== it.words.length) return;
    given = picked.map(i => it.words[i]).join(" ");
  } else if (it.t === "multi") {
    const sel = (sess.multi || []).slice().sort((a, b) => a - b);
    if (!sel.length) { showToast("Отметьте хотя бы один вариант"); return; }
    given = sel.join(",");
  } else {
    const inp = document.getElementById("ans");
    given = inp ? inp.value : "";
    if (!given.trim()) { showToast("Впишите ответ"); if (inp) inp.focus(); return; }
  }
  check(given);
}

function nextQuestion() {
  if (!sess) return;
  if (sess.pos + 1 >= sess.items.length) { finishSession(); return; }
  sess.pos++;
  sess.resp = null;
  sess.picked = [];
  sess.multi = [];
  sess.draft = "";
  render();
}

function finishSession() {
  const total = sess.items.length;
  const pct = total ? Math.round(sess.correct / total * 100) : 0;
  if (sess.mode === "lesson" && sess.lessonId) {
    const m = state.lessons[sess.lessonId] || { done: false, best: 0, tries: 0 };
    m.tries = (m.tries || 0) + 1;
    m.best = Math.max(m.best || 0, pct);
    if (pct >= 60) m.done = true;
    m.lastAt = Date.now();
    state.lessons[sess.lessonId] = m;
    state.lastLesson = sess.lessonId;
  }
  sess.phase = "result";
  sess.pct = pct;
  markToday();
  save();
  render();
}

function retryWrong() {
  if (!sess || !sess.wrong || !sess.wrong.length) return;
  sess = {
    mode: "lesson", lessonId: sess.lessonId, items: sess.wrong.slice(),
    pos: 0, correct: 0, wrong: [], phase: "quiz", resp: null, picked: []
  };
  render();
}

/* ─────────────── перевод выделенного текста ─────────────── */
const transCache = state.trans || (state.trans = {});
let transSeq = 0;
const transWait = new Map();
let chipEl = null, cardEl = null;

window.__translation = function (p) {
  if (!p || typeof p.id !== "number") return;
  const cb = transWait.get(p.id);
  if (!cb) return;
  transWait.delete(p.id);
  cb(p.ok ? p.text : null);
};

function translateText(text) {
  const key = text.toLowerCase().replace(/\s+/g, " ").trim();
  if (transCache[key]) return Promise.resolve(transCache[key]);
  return new Promise(resolve => {
    const bridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.translate;
    const remember = t => { if (t) { transCache[key] = t; save(); } resolve(t || null); };
    if (bridge) {
      const id = ++transSeq;
      const timer = setTimeout(() => {
        if (transWait.has(id)) { transWait.delete(id); resolve(null); }
      }, 12000);
      transWait.set(id, t => { clearTimeout(timer); remember(t); });
      bridge.postMessage({ id: id, text: text });
    } else {
      fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=en%7Cru")
        .then(r => r.json())
        .then(j => remember(j && j.responseData && j.responseData.translatedText))
        .catch(() => remember(null));
    }
  });
}

function selectedText() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return "";
  return sel.toString().replace(/\s+/g, " ").trim();
}

function clearSelectionUI() {
  if (chipEl) { chipEl.remove(); chipEl = null; }
  if (cardEl) { cardEl.remove(); cardEl = null; }
}

function showTranslateChip(x, y, text) {
  chipEl = document.createElement("button");
  chipEl.type = "button";
  chipEl.className = "selchip";
  chipEl.innerHTML = '<span class="sc-flag">RU</span> перевести';
  chipEl.style.left = Math.min(Math.max(10, x + 6), window.innerWidth - 150) + "px";
  chipEl.style.top = Math.min(y + 12, window.innerHeight - 46) + "px";
  chipEl.addEventListener("mousedown", e => e.preventDefault());
  chipEl.addEventListener("click", () => openTranslateCard(x, y, text));
  document.body.appendChild(chipEl);
}

function openTranslateCard(x, y, text) {
  clearSelectionUI();
  const card = document.createElement("div");
  card.className = "selcard";
  card.innerHTML = `<div class="sc-top"><span>EN → RU</span><button class="sc-close" type="button" aria-label="Закрыть">✕</button></div>
    <div class="sc-src">${esc(text)}</div>
    <div class="sc-out loading">перевожу…</div>`;
  // в угол, противоположный выделению, чтобы не закрывать варианты ответа
  card.style.left = "auto";
  if (y < window.innerHeight * 0.55) { card.style.top = "auto"; card.style.bottom = "26px"; }
  else { card.style.bottom = "auto"; card.style.top = "70px"; }
  card.querySelector(".sc-close").addEventListener("click", clearSelectionUI);
  document.body.appendChild(card);
  cardEl = card;
  translateText(text).then(t => {
    const out = card.querySelector(".sc-out");
    if (!out) return;
    out.classList.remove("loading");
    if (t) out.textContent = t;
    else { out.textContent = "Не удалось перевести — проверьте интернет."; out.classList.add("fail"); }
  });
}

document.addEventListener("mouseup", e => {
  if (e.target.closest(".selchip, .selcard, input, textarea")) return;
  const x = e.clientX, y = e.clientY;
  clearSelectionUI();
  const t = selectedText();
  if (!t || t.length > 320) return;
  showTranslateChip(x, y, t);
});

document.addEventListener("mousedown", e => {
  if (e.target.closest(".selchip, .selcard")) return;
  clearSelectionUI();
}, true);

$view.addEventListener("scroll", clearSelectionUI, { passive: true });
window.addEventListener("resize", clearSelectionUI);

/* на телефоне выделение делается долгим нажатием: mouseup не приходит */
if (window.matchMedia("(hover: none)").matches) {
  let lastSel = "";
  document.addEventListener("selectionchange", () => {
    const t = selectedText();
    if (!t || t === lastSel || t.length > 320) return;
    lastSel = t;
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const r = sel.getRangeAt(0).getBoundingClientRect();
    clearSelectionUI();
    showTranslateChip(Math.min(r.left + r.width / 2, window.innerWidth - 150), r.bottom, t);
  });
}


/* ─────────────── синхронизация ─────────────── */
function syncBase() { return String(window.SYNC_BASE || "").replace(/\/+$/, ""); }
function syncCode() { return (state.sync && state.sync.code) || ""; }
function syncStatus() {
  if (!syncBase()) return "не настроена";
  if (!state.sync || !state.sync.code) return "код не создан";
  return state.sync.lastAt ? "обновлено " + new Date(state.sync.lastAt).toLocaleString("ru-RU") : "ещё не синхронизировалось";
}
function newSyncCode() {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}

function mergeStates(a, b) {
  const out = Object.assign(blankState(), a);
  out.days = Array.from(new Set([...(a.days || []), ...(b.days || [])])).sort();
  out.totals = {
    a: Math.max((a.totals && a.totals.a) || 0, (b.totals && b.totals.a) || 0),
    c: Math.max((a.totals && a.totals.c) || 0, (b.totals && b.totals.c) || 0)
  };
  out.lessons = {};
  for (const k of new Set([...Object.keys(a.lessons || {}), ...Object.keys(b.lessons || {})])) {
    const x = (a.lessons || {})[k] || {}, y = (b.lessons || {})[k] || {};
    out.lessons[k] = {
      done: !!(x.done || y.done), best: Math.max(x.best || 0, y.best || 0),
      tries: Math.max(x.tries || 0, y.tries || 0), lastAt: Math.max(x.lastAt || 0, y.lastAt || 0)
    };
  }
  out.items = {};
  for (const k of new Set([...Object.keys(a.items || {}), ...Object.keys(b.items || {})])) {
    const x = (a.items || {})[k] || {}, y = (b.items || {})[k] || {};
    out.items[k] = { w: Math.max(x.w || 0, y.w || 0), r: Math.max(x.r || 0, y.r || 0), last: Math.max(x.last || 0, y.last || 0) };
  }
  out.words = {};
  for (const k of new Set([...Object.keys(a.words || {}), ...Object.keys(b.words || {})])) {
    const x = (a.words || {})[k], y = (b.words || {})[k];
    if (!x || !y) { out.words[k] = x || y; continue; }
    out.words[k] = (x.seen || 0) > (y.seen || 0) ? x : (y.seen || 0) > (x.seen || 0) ? y : ((x.box || 0) >= (y.box || 0) ? x : y);
  }
  out.homework = {};
  for (const id of new Set([...Object.keys(a.homework || {}), ...Object.keys(b.homework || {})])) {
    const xa = ((a.homework || {})[id] || {}).answers || {};
    const ya = ((b.homework || {})[id] || {}).answers || {};
    const ans = {};
    for (const k of new Set([...Object.keys(xa), ...Object.keys(ya)])) {
      const x = xa[k] || "", y = ya[k] || "";
      ans[k] = x.length >= y.length ? x : y;
    }
    out.homework[id] = { answers: ans };
  }
  out.lastLesson = a.lastLesson || b.lastLesson || null;
  const upAll = [...(a.uploads || []), ...(b.uploads || [])];
  const upSeen = new Set();
  out.uploads = upAll.filter(u => { if (!u || !u.name || upSeen.has(u.name)) return false; upSeen.add(u.name); return true; });
  return out;
}

async function syncNow(silent) {
  const base = syncBase();
  if (!base) { if (!silent) showToast("Сервер синхронизации ещё не настроен"); return false; }
  const code = syncCode();
  if (!code) { if (!silent) showToast("Сначала создайте код"); return false; }
  const url = base + "/api/sync?code=" + encodeURIComponent(code);
  try {
    const res = await fetch(url, { headers: { "accept": "application/json" } });
    let remote = null;
    if (res.ok) { remote = await res.json().catch(() => null); }
    let merged = state;
    if (remote && remote.state) merged = mergeStates(state, remote.state);
    merged.sync = { code: code, lastAt: Date.now(), status: "ok" };
    state = merged;
    const put = await fetch(url, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ updatedAt: Date.now(), state: state })
    });
    if (!put.ok) throw new Error("push " + put.status);
    save();
    if (!silent) { render(true); showToast("Синхронизировано"); }
    else { const el = document.getElementById("syncstatus"); if (el) el.textContent = syncStatus(); }
    return true;
  } catch (e) {
    if (!silent) showToast("Синхронизация не удалась — проверьте интернет");
    return false;
  }
}

/* ─────────────── события ─────────────── */
function onClick(e) {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const a = t.dataset.act;
  switch (a) {
    case "go":
      sess = null;
      route = { name: t.dataset.view || "today" };
      render();
      break;
    case "start":
      startLesson(t.dataset.lesson);
      break;
    case "cheat":
      sess = null;
      route = { name: "cheat" };
      render();
      break;
    case "review":
      startReview();
      break;
    case "begin":
      if (sess) { sess.phase = "quiz"; sess.pos = 0; sess.resp = null; sess.picked = []; render(); }
      break;
    case "opt":
      if (sess && !sess.resp) check(t.dataset.i);
      break;
    case "judge":
      if (sess && !sess.resp) check(t.dataset.v);
      break;
    case "sort":
      if (sess && !sess.resp) check(t.dataset.i);
      break;
    case "multi": {
      if (!sess || sess.resp) break;
      const i = Number(t.dataset.i);
      const arr = (sess.multi || []).map(Number);
      const at = arr.indexOf(i);
      if (at === -1) arr.push(i); else arr.splice(at, 1);
      sess.multi = arr;
      render(true);
      break;
    }
    case "word":
      if (sess && !sess.resp) { sess.picked.push(Number(t.dataset.i)); render(true); }
      break;
    case "unpick":
      if (sess && !sess.resp) { sess.picked.splice(Number(t.dataset.i), 1); render(true); }
      break;
    case "check":
      doCheck();
      break;
    case "next":
      nextQuestion();
      break;
    case "retry":
      retryWrong();
      break;
    case "rule":
      if (sess) { ruleOpen = true; render(true); }
      break;
    case "close-rule":
      if (e.target.closest(".overlay-card") && !e.target.closest(".sc-close")) return;
      ruleOpen = false;
      render(true);
      break;
    case "synccreate":
      state.sync = { code: newSyncCode(), lastAt: 0 };
      save(); render(); syncNow(true);
      break;
    case "synccopy":
      if (syncCode()) hwCopy(syncCode());
      break;
    case "syncnow":
      syncNow(false);
      break;
    case "syncjoin": {
      const el = document.getElementById("synccode");
      const v = (el && el.value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (!/^[A-Z0-9]{6}$/.test(v)) { showToast("Код — 6 латинских букв и цифр"); break; }
      state.sync = { code: v, lastAt: 0 };
      save(); render();
      syncNow(false);
      break;
    }
    case "stexport":
      hwSaveFile("b1-progress-" + dayKey(new Date()) + ".json", JSON.stringify(state, null, 2), "application/json");
      break;
    case "reset":
      if (window.confirm("Сбросить весь прогресс? Обратно не вернуть.")) {
        state = blankState();
        sess = null;
        save();
        render();
        showToast("Прогресс сброшен");
      }
      break;
  }
}

$view.addEventListener("input", e => {
  if (sess && sess.phase === "quiz" && e.target && e.target.id === "ans") sess.draft = e.target.value;
});

document.addEventListener("change", e => {
  if (!e.target || e.target.id !== "statefile") return;
  const f = e.target.files && e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const s = JSON.parse(r.result);
      if (!s || typeof s !== "object" || !s.totals) throw new Error("bad");
      if (!window.confirm("Заменить текущий прогресс данными из файла?")) return;
      state = Object.assign(blankState(), s);
      save();
      render();
      showToast("Прогресс загружен из файла");
    } catch (err) {
      showToast("Это не файл прогресса");
    }
  };
  r.readAsText(f);
});

$view.addEventListener("click", onClick);
$nav.addEventListener("click", onClick);

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && (chipEl || cardEl)) { clearSelectionUI(); return; }
  if (ruleOpen) {
    if (e.key === "Escape") { e.preventDefault(); ruleOpen = false; render(true); }
    return;
  }
  if (e.key === "Escape" && sess) {
    sess = null; route = { name: "program" }; render(); return;
  }
  if (!sess) return;
  if (e.key === "Enter") {
    if (sess.phase === "theory") { e.preventDefault(); sess.phase = "quiz"; render(); return; }
    if (sess.phase === "result") { e.preventDefault(); sess = null; route = { name: "program" }; render(); return; }
    if (sess.phase === "quiz") {
      e.preventDefault();
      if (sess.resp) nextQuestion(); else doCheck();
    }
    return;
  }
  if (sess.phase === "quiz" && !sess.resp) {
    const it = sess.items[sess.pos].it;
    if (/^[1-9]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if (it.t === "choice" && idx < it.opts.length) check(String(idx));
      else if (it.t === "judge" && idx < 2) check(idx === 0 ? "true" : "false");
      else if (it.t === "sort" && idx < it.cats.length) check(String(idx));
    }
  }
});

/* ─────────────── старт ─────────────── */
render();

if (syncBase() && syncCode()) setTimeout(() => syncNow(true), 1200);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && syncBase() && syncCode()) syncNow(true);
});
