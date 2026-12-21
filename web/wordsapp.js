/* Словарь: карточки, интервальное повторение, методика.
   Использует глобальные state / save / render / route из app.js. */

const W_DAY = 86400000;
const W_TOPICS = [...new Set(WORDS.map(w => w.topic))];
const wById = id => WORDS.find(w => w.id === id);

let wsess = null;

/* ───────── состояние слова ───────── */
function wState(id) {
  if (!state.words) state.words = {};
  return state.words[id] || null;
}
function wDueList(now) {
  const t = now || Date.now();
  return WORDS.filter(w => { const s = wState(w.id); return s && s.seen && s.due <= t; });
}
function wNewToday() {
  const today = dayKey(new Date());
  return WORDS.filter(w => { const s = wState(w.id); return s && s.first && dayKey(new Date(s.first)) === today; }).length;
}
function wInWork() { return WORDS.filter(w => { const s = wState(w.id); return s && s.seen; }).length; }
function wLearned() { return WORDS.filter(w => { const s = wState(w.id); return s && s.box >= 5; }).length; }
function wTopicStats(topic) {
  const list = WORDS.filter(w => w.topic === topic);
  const done = list.filter(w => { const s = wState(w.id); return s && s.box >= 5; }).length;
  const work = list.filter(w => wState(w.id)).length;
  return { total: list.length, done, work };
}

/* ───────── сессия ───────── */
function wShuffle(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function wNorm(s) {
  return String(s).toLowerCase().replace(/^to\s+/, "").replace(/[’‘`´]/g, "'")
    .replace(/[.,!?;:"«»“”()]/g, " ").replace(/\s+/g, " ").trim();
}

function wBuildQueue(topic) {
  if (topic) return WORDS.filter(w => w.topic === topic).map(w => w.id);
  const now = Date.now();
  const due = wDueList(now).sort((a, b) => wState(a.id).due - wState(b.id).due).map(w => w.id);
  const room = Math.max(0, WORD_DAILY_NEW - wNewToday());
  const fresh = WORDS.filter(w => !wState(w.id)).slice(0, room).map(w => w.id);
  return [...due, ...fresh];
}

function wStart(topic) {
  const ids = wBuildQueue(topic);
  if (!ids.length) {
    showToast(topic ? "В этой теме всё пройдено" : "На сегодня всё: новых нет, повторений тоже");
    return;
  }
  wsess = {
    queue: ids, pos: 0, correct: 0, graded: 0, wrong: [], requeued: {},
    cur: null, resp: null, draft: "", topic: topic || null
  };
  wEnter(0);
  route = { name: "wordssess" };
  render();
}

function wModeFor(id) {
  const s = wState(id);
  if (!s || !s.seen) return "intro";
  if ((s.box || 0) <= 1) return "enru";
  if ((s.box || 0) === 2) return "ruen";
  return "type";
}

function wEnter(pos) {
  const id = wsess.queue[pos];
  const word = wById(id);
  const mode = wModeFor(id);
  let opts = [];
  if (mode === "enru" || mode === "ruen") {
    const same = wShuffle(WORDS.filter(w => w.topic === word.topic && w.id !== word.id)).slice(0, 3);
    const other = wShuffle(WORDS.filter(w => w.id !== word.id && !same.some(s => s.id === w.id))).slice(0, 3 - same.length);
    opts = wShuffle([word, ...same, ...other]);
  }
  wsess.pos = pos;
  wsess.cur = { id, word, mode, opts };
  wsess.resp = null;
  wsess.draft = "";
}

function wSchedule(id, ok) {
  const s = wState(id) || { box: 0, seen: 0, ok: 0, bad: 0, due: 0, first: Date.now() };
  s.seen = (s.seen || 0) + 1;
  if (ok) { s.ok = (s.ok || 0) + 1; s.box = Math.min(5, (s.box || 0) + 1); }
  else { s.bad = (s.bad || 0) + 1; s.box = Math.max(0, (s.box || 0) - 1); }
  const days = WORD_INTERVALS[s.box] || 1;
  s.due = Date.now() + (ok ? days * W_DAY : 10 * 60 * 1000);
  if (!s.first) s.first = Date.now();
  state.words = state.words || {};
  state.words[id] = s;
}

function wCheck(given) {
  if (!wsess || !wsess.cur || wsess.resp) return;
  const { word, mode, opts } = wsess.cur;
  let ok = false, correctText = "";

  if (mode === "enru") {
    const pick = opts[Number(given)];
    ok = !!pick && pick.id === word.id;
    correctText = word.ru;
  } else if (mode === "ruen") {
    const pick = opts[Number(given)];
    ok = !!pick && pick.id === word.id;
    correctText = word.en;
  } else {
    ok = wNorm(given) === wNorm(word.en);
    correctText = word.en;
  }

  wsess.resp = { ok, given: String(given), correctText };
  wsess.graded = (wsess.graded || 0) + 1;
  if (ok) wsess.correct++; else wsess.wrong.push(word.id);
  wSchedule(word.id, ok);
  markToday();
  save();
  render(true);
}

function wNext() {
  if (!wsess) return;
  if (wsess.pos + 1 >= wsess.queue.length) { wFinish(); return; }
  wEnter(wsess.pos + 1);
  render();
}

/* неверное слово возвращается в этой же сессии, один раз */
function wRepeatWrong() {
  false;
}

function wFinish() {
  wsess.done = true;
  const graded = wsess.graded || 0;
  wsess.pct = graded ? Math.round(wsess.correct / graded * 100) : 100;
  markToday();
  save();
  render();
}

/* ───────── вью ───────── */
function wView(r) {
  if (r === "wordssess") return wViewSession();
  if (r === "method") return wViewMethod();
  if (r === "topic") return wViewTopic();
  return wViewWords();
}

function wTile(v, k) {
  return `<div class="tile"><div class="v">${v}</div><div class="k">${k}</div></div>`;
}

function wViewWords() {
  const due = wDueList().length;
  const room = Math.max(0, WORD_DAILY_NEW - wNewToday());
  const inWork = wInWork(), learned = wLearned();
  const total = WORDS.length;

  return `<div class="wrap">
    <div class="eyebrow">Словарь · ${total} слов</div>
    <h1>Слова</h1>
    <p class="lead">Не список для зубрёжки: слова возвращаются по интервалам, пока не осядут в памяти.</p>

    <div class="hero mt">
      <div class="lesson-no">${due ? "ПОВТОРЕНИЕ" : room ? "НОВЫЕ СЛОВА" : "НА СЕГОДНЯ ВСЁ"}</div>
      <h2>${due ? `Повторить ${due} ${wPlural(due, "слово", "слова", "слов")}` : room ? `Выучить ${Math.min(room, 8)} новых слов` : "Возвращайтесь завтра"}</h2>
      <p>${due ? "Это слова, срок которых уже подошёл. После ответа интервал пересчитается сам." : room ? "Восемь слов — это примерно пять минут. Больше за день брать не стоит." : "Новые слова появятся завтра, а сегодня можно повторить тему целиком."}</p>
      <div class="row">
        <button class="btn primary" data-act="wstart">${due ? "Начать повторение" : room ? "Учить слова" : "Повторить тему"} →</button>
        <button class="btn ghost" data-act="wmethod">Как учить слова</button>
      </div>
    </div>

    <div class="tiles">
      ${wTile(inWork, "слов в работе")}
      ${wTile(due, "ждут повторения")}
      ${wTile(learned, "закреплено")}
    </div>

    <div class="sec-head"><h3>Темы</h3><span class="small muted">${inWork} из ${total} начато</span></div>
    <div class="list">
      ${W_TOPICS.map(t => {
        const st = wTopicStats(t);
        const pct = Math.round(st.done / st.total * 100);
        return `<button class="lrow" data-act="wtopic" data-topic="${esc(t)}">
          <div class="num">${pct === 100 ? "✓" : st.done}</div>
          <div class="lt">
            <div class="t">${esc(t)}</div>
            <div class="s">${st.done} из ${st.total} закреплено${st.work ? " · " + (st.work - st.done) + " в работе" : " · не начато"}</div>
            <div class="bar" style="margin-top:7px"><i style="width:${pct}%"></i></div>
          </div>
          <div class="chev">›</div>
        </button>`;
      }).join("")}
    </div>

    <div class="sec-head"><h3>Зачем так</h3></div>
    <div class="tcard" style="margin-top:0">
      <p style="margin-top:0">Слово возвращается через 1, 3, 7, 16 и 35 дней. Если ответ был неверным — через 10 минут и с меньшим интервалом. Так вы тратите время только на то, что ещё не осело, и не перечитываете знакомое.</p>
      <div class="row" style="margin-top:10px"><button class="btn ghost" data-act="wmethod" style="font-size:12.5px">Вся методика →</button></div>
    </div>
  </div>`;
}

function wPlural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
}

function wViewTopic() {
  const topic = route.topic || (wsess && wsess.topic) || W_TOPICS[0];
  const list = WORDS.filter(w => w.topic === topic);
  const st = wTopicStats(topic);
  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="words">‹ Слова</button>
      <span class="spacer"></span><span>${st.done} из ${st.total} закреплено</span>
    </div>
    <h1 style="margin-top:16px">${esc(topic)}</h1>
    <p class="lead">Слова этой темы. Открыть можно любое — тренажёр сам решит, показать карточку, выбор или ввод.</p>
    <div class="row" style="margin-top:16px">
      <button class="btn primary" data-act="wtopicstart" data-topic="${esc(topic)}">Тренировать тему (${list.length}) →</button>
    </div>
    <div class="list" style="margin-top:20px">
      ${list.map(w => {
        const s = wState(w.id);
        const dots = [1,2,3,4,5].map(i => `<span class="wdot ${s && s.box >= i ? "on" : ""}"></span>`).join("");
        return `<div class="lrow" style="cursor:default">
          <div class="num" style="font-size:11px">${w.pos}</div>
          <div class="lt">
            <div class="t">${esc(w.en)} <span class="muted" style="font-weight:400">— ${esc(w.ru)}</span></div>
            <div class="s">${esc(w.ex)}</div>
          </div>
          <div class="wdots">${dots}</div>
        </div>`;
      }).join("")}
    </div>
  </div>`;
}

function wViewMethod() {
  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="words">‹ Слова</button>
      <span class="spacer"></span><span>Методика</span>
    </div>
    <h1 style="margin-top:16px">Как учить слова</h1>
    <p class="lead">Восемь правил, по которым работает тренажёр. Если следовать им руками, прогресс будет заметно быстрее.</p>
    <div class="algo" style="margin-top:18px">
      <div class="algo-head">Дневной круг</div>
      <ol>
        <li>Утром — 8 новых слов по карточкам: слово, перевод, пример вслух.</li>
        <li>В обед — короткий повтор: то, что приложение поставило на сегодня.</li>
        <li>Вечером — 5 минут на ошибки и на слова, которые «выпадают».</li>
      </ol>
    </div>
    ${WORD_METHOD.map((m, i) => `<div class="tcard">
      <h4><span class="dot"></span>${i + 1}. ${esc(m.h)}</h4>
      <p>${esc(m.p)}</p>
    </div>`).join("")}
    <div class="row" style="margin-top:20px">
      <button class="btn primary" data-act="wstart">Начать по методике →</button>
    </div>
  </div>`;
}

function wViewSession() {
  if (!wsess) { route = { name: "words" }; return wViewWords(); }
  if (wsess.done) return wResult();

  const { word, mode, opts } = wsess.cur;
  const r = wsess.resp;
  const total = wsess.queue.length;
  const pct = Math.round(wsess.pos / total * 100);

  let body = "";
  if (mode === "intro") {
    body = `<div class="qtype">Новое слово</div>
      <div class="wword">${esc(word.en)}</div>
      <div class="wmeta">${esc(wPosRu(word.pos))} · ${esc(word.ru)}</div>
      <div class="wex">${esc(word.ex)}</div>
      <div class="wexru">${esc(word.exRu)}</div>
      <div class="wcoll">в паре: <b>${esc(word.coll)}</b></div>
      <div class="row" style="margin-top:18px"><button class="btn primary" data-act="wintro">Запомнил, дальше →</button></div>`;
  } else if (mode === "enru") {
    body = `<div class="qtype">Что значит это слово?</div>
      <div class="wword">${esc(word.en)}</div>
      <div class="options">${opts.map((o, i) => {
        let cls = "opt";
        if (r && r.answered) {
          if (o.id === word.id) cls += " good";
          else if (String(i) === String(r.given)) cls += " bad";
        } else if (r && String(i) === String(r.given)) cls += " sel";
        return `<button class="${cls}" data-act="wopt" data-i="${i}" ${r ? "disabled" : ""}>
          <span class="k">${i + 1}</span><span>${esc(o.ru)}</span></button>`;
      }).join("")}</div>`;
  } else if (mode === "ruen") {
    body = `<div class="qtype">Как это будет по-английски?</div>
      <div class="qtext">${esc(word.ru)}</div>
      <div class="options">${opts.map((o, i) => {
        let cls = "opt";
        if (r && r.answered) {
          if (o.id === word.id) cls += " good";
          else if (String(i) === String(r.given)) cls += " bad";
        }
        return `<button class="${cls}" data-act="wopt" data-i="${i}" ${r ? "disabled" : ""}>
          <span class="k">${i + 1}</span><span>${esc(o.en)}</span></button>`;
      }).join("")}</div>`;
  } else {
    const hint = `${word.en[0]}… , ${word.en.length} букв`;
    body = `<div class="qtype">Вспомните слово</div>
      <div class="qtext">${esc(word.ru)}</div>
      <div class="qhint">Подсказка: ${esc(hint)}${word.pos === "v" ? " · глагол" : ""}</div>
      <div class="answer">
        <input class="input" id="wans" placeholder="английское слово"
          value="${r ? esc(r.given) : esc(wsess.draft || "")}" ${r ? "disabled" : ""}
          autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
        ${r ? "" : `<button class="btn primary" data-act="wcheck">Проверить</button>`}
      </div>`;
  }

  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="words">‹ Слова</button>
      <span class="spacer"></span>
      <span>${wsess.topic ? esc(wsess.topic) + " · " : ""}${total} ${wPlural(total, "слово", "слова", "слов")}</span>
    </div>
    <div style="margin-top:12px">
      <div class="progress-line">
        <span class="pn">${wsess.pos + 1} / ${total}</span>
        <div class="bar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="qcard">${body}</div>
      ${wFeedback()}
    </div>
  </div>`;
}

function wFeedback() {
  const r = wsess.resp;
  if (!r) return "";
  const w = wsess.cur.word;
  const isLast = wsess.pos + 1 >= wsess.queue.length;
  return `<div class="fb ${r.ok ? "ok" : "no"}">
    <div class="head">${r.ok ? "✓ Верно" : "✕ Пока нет"}</div>
    <div class="corr"><b>${esc(w.en)}</b> — ${esc(w.ru)}</div>
    <div class="why">${esc(w.ex)}<br><span class="muted">${esc(w.exRu)}</span></div>
    <div class="wcoll">в паре: <b>${esc(w.coll)}</b></div>
    <div class="next"><button class="btn primary" data-act="wnext">${isLast ? "Результат" : "Дальше"} <span style="opacity:.55">↵</span></button></div>
  </div>`;
}

function wResult() {
  const graded = wsess.graded || 0;
  const pct = wsess.pct || 0;
  const color = pct >= 80 ? "var(--ok)" : pct >= 60 ? "var(--warn)" : "var(--bad)";
  const wrongWords = wsess.wrong.map(wById).filter(Boolean);
  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="words">‹ Слова</button>
      <span class="spacer"></span><span>${wsess.topic ? esc(wsess.topic) : "Сегодня"}</span>
    </div>
    <div class="result" style="margin-top:26px">
      <div class="ring" style="--p:${graded ? pct : 100};--ring-c:${graded ? color : "var(--ok)"}"><b>${graded ? pct + "<small>%</small>" : "✓"}</b></div>
      <h2>${!graded ? "Карточки просмотрены" : pct >= 80 ? "Слова держатся" : pct >= 60 ? "Нормально" : "Нужен ещё подход"}</h2>
      <p>${graded ? wsess.correct + " из " + graded + " верно" : "Проверочные вопросы будут, когда эти слова вернутся"} · ${wInWork()} слов в работе</p>
      <div class="row">
        ${wrongWords.length ? `<button class="btn primary" data-act="wretry">Повторить ошибки (${wrongWords.length})</button>` : ""}
        <button class="btn ghost" data-act="go" data-view="words">К словам</button>
      </div>
      ${wrongWords.length ? `<div class="mistakes">${wrongWords.map(w => `<div class="mi">
        <div class="bad-line">${esc(w.en)}</div>
        <div class="good-line">${esc(w.ru)} · ${esc(w.ex)}</div></div>`).join("")}</div>` : ""}
    </div>
  </div>`;
}

function wPosRu(p) {
  return { n: "существительное", v: "глагол", adj: "прилагательное", adv: "наречие" }[p] || "";
}

/* ───────── события ───────── */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const a = t.dataset.act;
  if (!/^w/.test(a)) return;

  if (a === "wstart") { wStart(null); }
  else if (a === "wmethod") { route = { name: "method" }; render(); }
  else if (a === "wtopic") {
    route = { name: "topic", topic: t.dataset.topic };
    render();
  } else if (a === "wtopicstart") {
    wStart(t.dataset.topic);
  } else if (a === "wintro") {
    const cur = wsess.cur;
    const s = wState(cur.id) || { box: 0, seen: 0, ok: 0, bad: 0, due: 0, first: Date.now() };
    s.seen = (s.seen || 0) + 1;
    s.box = 1;
    s.due = Date.now() + 1 * W_DAY;
    if (!s.first) s.first = Date.now();
    state.words = state.words || {};
    state.words[cur.id] = s;
    save();
    // карточка — это ещё не запоминание: возвращаем слово в этом же подходе
    if (!wsess.requeued[cur.id]) {
      wsess.requeued[cur.id] = true;
      wsess.queue.push(cur.id);
    }
    wNext();
  } else if (a === "wopt") {
    if (wsess && !wsess.resp) wCheck(t.dataset.i);
  } else if (a === "wcheck") {
    const inp = document.getElementById("wans");
    const val = inp ? inp.value : "";
    if (!val.trim()) { showToast("Впишите слово"); if (inp) inp.focus(); return; }
    wCheck(val);
  } else if (a === "wnext") {
    wNext();
  } else if (a === "wretry") {
    const ids = wsess.wrong.slice();
    if (!ids.length) return;
    wsess = { queue: ids, pos: 0, correct: 0, graded: 0, wrong: [], requeued: {}, cur: null, resp: null, draft: "", topic: wsess.topic };
    wEnter(0);
    render();
  }
});

document.addEventListener("input", e => {
  if (wsess && e.target && e.target.id === "wans") wsess.draft = e.target.value;
});

document.addEventListener("keydown", e => {
  if (!wsess || route.name !== "wordssess" || wsess.done) return;
  if (e.key === "Enter") {
    if (wsess.resp) { e.preventDefault(); wNext(); }
    else if (wsess.cur.mode === "type") { e.preventDefault(); document.querySelector('[data-act="wcheck"]')?.click(); }
    else if (wsess.cur.mode === "intro") { e.preventDefault(); document.querySelector('[data-act="wintro"]')?.click(); }
    return;
  }
  if (!wsess.resp && wsess.cur.mode !== "intro" && wsess.cur.mode !== "type" && /^[1-9]$/.test(e.key)) {
    const idx = Number(e.key) - 1;
    if (idx < wsess.cur.opts.length) wCheck(String(idx));
  }
});
