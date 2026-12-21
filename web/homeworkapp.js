/* Домашка: список листов, письменная часть с образцами, экспорт ответов,
   загрузка нового PDF в inbox (на Mac — в ~/B1Trainer/homework/inbox). */

let hwTheoryOpen = false;

/* ───────── состояние ───────── */
function hwById(id) { return HOMEWORK.find(h => h.id === id) || null; }
function hwDrill(id) { return COURSE.lessons.find(l => l.id === id && l.hw) || null; }
function hwDrillCount(id) { const d = hwDrill(id); return d && d.items ? d.items.length : 0; }

function hwAnswers(id) {
  if (!state.homework) state.homework = {};
  const s = state.homework[id] || (state.homework[id] = { answers: {} });
  if (!s.answers) s.answers = {};
  return s.answers;
}

function hwAnswered(id) {
  const a = hwAnswers(id);
  return hwById(id).writing.filter((_, i) => (a[i] || "").trim().length > 0).length;
}

/* ───────── экспорт ───────── */
function hwExportText(h) {
  const ans = hwAnswers(h.id);
  const out = [];
  out.push(h.title);
  out.push("Дата: " + new Date().toLocaleDateString("ru-RU"));
  out.push("");
  h.writing.forEach((w, i) => {
    out.push((i + 1) + ". " + w.q);
    out.push((ans[i] || "").trim() || "—");
    out.push("");
  });
  return out.join("\n");
}

function hwExportHtml(h) {
  const ans = hwAnswers(h.id);
  const esc2 = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const items = h.writing.map((w, i) => `<div class="q"><div class="qq">${i + 1}. ${esc2(w.q)}</div>
    <div class="aa">${(ans[i] || "").trim() ? esc2(ans[i].trim()) : "—"}</div></div>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc2(h.title)}</title>
<style>
  body{font:16px/1.6 Georgia, "Times New Roman", serif;max-width:760px;margin:40px auto;padding:0 24px;color:#111}
  h1{font-size:22px;margin:0 0 4px}
  .meta{color:#666;font-size:13px;margin-bottom:28px;font-family:-apple-system,sans-serif}
  .q{margin:0 0 22px;page-break-inside:avoid}
  .qq{font-weight:600;margin-bottom:6px}
  .aa{white-space:pre-wrap;margin-left:2px;padding-left:12px;border-left:2px solid #d8dbe2}
  @media print{body{margin:14mm auto}}
</style></head><body>
<h1>${esc2(h.title)}</h1>
<div class="meta">Имя: ____________________ · Дата: ${new Date().toLocaleDateString("ru-RU")}</div>
${items}
</body></html>`;
}

function hwSaveFile(name, text, mime) {
  const bridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.savefile;
  if (bridge) {
    bridge.postMessage({ name: name, text: text });
    showToast("Сохранено в ~/Downloads/B1-Homework/" + name);
    return;
  }
  const blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  showToast("Файл скачан: " + name);
}

function hwCopy(text) {
  const bridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.copy;
  if (bridge) { bridge.postMessage({ text: text }); showToast("Скопировано — можно вставлять в Kami"); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Скопировано — можно вставлять в Kami"),
      () => showToast("Не удалось скопировать: выделите текст и нажмите ⌘C")
    );
  } else {
    showToast("Выделите текст и нажмите ⌘C");
  }
}

function hwPrint(h) {
  const html = hwExportHtml(h);
  const w = window.open("", "_blank");
  if (w) {
    w.document.write(html);
    w.document.close();
    setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 300);
    return;
  }
  hwSaveFile(h.id + ".html", html, "text/html;charset=utf-8");
  showToast("Открыл HTML в загрузках — оттуда печать в PDF");
}

/* ───────── загрузка нового PDF ───────── */
const HW_INBOX_CODE = "B1INBX";

function hwFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result);
      let bin = "";
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      resolve(btoa(bin));
    };
    reader.onerror = () => reject(new Error("read"));
    reader.readAsArrayBuffer(file);
  });
}

async function hwUpload(file) {
  if (!file) return;
  if (file.size > 3 * 1024 * 1024) { showToast("Файл больше 3 МБ — пришлите его в чат"); return; }
  showToast("Загружаю файл…");

  let b64 = "";
  try { b64 = await hwFileToBase64(file); }
  catch (e) { showToast("Не удалось прочитать файл"); return; }

  // файл кладём в общий inbox («B1INBX») — его забирает ассистент,
  // код синхронизации прогресса для этого не нужен
  if (!state.sync || !state.sync.code) state.sync = { code: newSyncCode(), lastAt: 0 };
  const code = (typeof HW_INBOX_CODE !== "undefined" && HW_INBOX_CODE) || "B1INBX";

  // 1) локальный inbox на Mac (если приложение нативное)
  const bridge = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.inbox;
  if (bridge) bridge.postMessage({ name: file.name, data: b64 });

  // 2) сервер — работает и с телефона
  let uploaded = false, id = null;
  const base = syncBase();
  if (base) {
    try {
      const res = await fetch(base + "/api/homework?code=" + encodeURIComponent(code), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: file.name, data: b64, at: Date.now() })
      });
      const j = await res.json().catch(() => null);
      if (res.ok && j && j.ok) { uploaded = true; id = j.id; }
    } catch (e) { uploaded = false; }
  }

  if (!bridge && !uploaded) {
    showToast(
      base
        ? "Не получилось отправить — проверьте интернет"
        : "Загрузка с сайта отключена (нет сервера). Откройте «Домашку» в приложении B1 Trainer на Mac — файл попадёт в inbox, — или просто пришлите PDF в чат.",
      6000
    );
    return;
  }

  state.uploads = state.uploads || [];
  if (!state.uploads.some(u => u.name === file.name)) {
    state.uploads.unshift({ name: file.name, at: Date.now(), id: id, synced: uploaded });
  }
  save();
  showToast(uploaded ? "Файл загружен. Напишите в чат ассистенту: «разбери домашку»" : "Файл сохранён в inbox. Напишите в чат ассистенту: «разбери домашку»");
  render(true);
  if (uploaded) syncNow(true);
}

/* ───────── вью ───────── */
function hwCanUpload() {
  const bridge = !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.inbox);
  return bridge || !!syncBase();
}
function hwView(r) {
  if (r === "hwset") return hwViewSet(route.id);
  if (r === "hwexport") return hwViewExport(route.id);
  return hwViewList();
}

function hwViewList() {
  const uploads = (state.uploads || []).filter(u => !HOMEWORK.some(h => h.source === u.name));
  return `<div class="wrap">
    <div class="eyebrow">Домашка от репетитора</div>
    <h1>Домашка</h1>
    <p class="lead">Загрузите сюда лист из Kami — я разберу его на правила, тренировку и письменные ответы с образцами.</p>

    ${hwCanUpload() ? `<label class="upload mt" data-act="hwpick">
      <input type="file" id="hwfile" accept="application/pdf,image/*" hidden>
      <div class="up-ic">＋</div>
      <div>
        <div class="up-t">Загрузить домашку (PDF)</div>
        <div class="up-s">PDF из Kami или другого листа. После загрузки напишите в наш чат ассистенту «разбери домашку» — лист появится здесь с правилами, тренировкой и письменной частью.</div>
      </div>
    </label>` : `<div class="upload mt" style="cursor:default">
      <div class="up-ic">＋</div>
      <div>
        <div class="up-t">Загрузить домашку (PDF)</div>
        <div class="up-s">В этой версии (браузер/телефон) загрузка файла отключена — сервера больше нет. Откройте «Домашку» в приложении B1 Trainer на Mac (файл попадёт в inbox) или пришлите PDF в чат — я разберу его и добавлю сюда.</div>
      </div>
    </div>`}

    ${uploads.length ? `<div class="sec-head"><h3>Ждут разбора</h3></div>
      <div class="list">${uploads.map(u => `<div class="lrow" style="cursor:default">
        <div class="num">PDF</div>
        <div class="lt"><div class="t">${esc(u.name)}</div><div class="s">загружено ${new Date(u.at).toLocaleDateString("ru-RU")} · напишите в наш чат: «разбери домашку»</div></div>
      </div>`).join("")}</div>` : ""}

    <div class="sec-head"><h3>Разобранные листы</h3><span class="small muted">${HOMEWORK.length}</span></div>
    <div class="list">
      ${HOMEWORK.map(h => {
        const done = hwAnswered(h.id);
        const total = h.writing.length;
        const pct = Math.round(done / total * 100);
        return `<button class="lrow" data-act="hwopen" data-id="${h.id}">
          <div class="num">${pct === 100 ? "✓" : done}</div>
          <div class="lt">
            <div class="t">${esc(h.title)}</div>
            <div class="s">письменно ${done} из ${total} · тренировка ${hwDrillCount(h.id)} заданий</div>
            <div class="bar" style="margin-top:7px"><i style="width:${pct}%"></i></div>
          </div>
          <div class="chev">›</div>
        </button>`;
      }).join("")}
    </div>

    <p class="small muted" style="margin-top:16px">Лист из PDF превращается в: правила (theory), тренировку на движке приложения и письменную часть с образцами ответов. Ответы сохраняются по мере ввода.</p>
  </div>`;
}

function hwViewSet(id) {
  const h = hwById(id);
  if (!h) { route = { name: "homework" }; return hwViewList(); }
  const ans = hwAnswers(id);
  const done = hwAnswered(id);

  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="go" data-view="homework">‹ Домашка</button>
      <span class="spacer"></span><span>${done} из ${h.writing.length} написано</span>
    </div>
    <h1 style="margin-top:14px;font-size:24px">${esc(h.title)}</h1>
    <p class="lead">${esc(h.task)} ${esc(h.goal)}</p>
    <div class="row" style="margin-top:16px;flex-wrap:wrap">
      <button class="btn primary" data-act="hwdrill" data-id="${h.id}">Тренировка (${hwDrillCount(h.id)}) →</button>
      <button class="btn ghost" data-act="hwtheory">Правило</button>
      <button class="btn ghost" data-act="hwexport" data-id="${h.id}">Экспорт ответов</button>
    </div>

    ${hwTheoryOpen ? `<div style="margin-top:14px">
      ${h.theory.map(t => `<div class="tcard">
        <h4><span class="dot"></span>${esc(t.h)}</h4>
        <p>${esc(t.p)}</p>
        ${(t.ex || []).map(e => `<div class="ex"><div class="e"><span class="en">${esc(e[0])}</span><span class="ru">${esc(e[1])}</span></div></div>`).join("")}
      </div>`).join("")}
      ${algoHtml(h)}
    </div>` : ""}

    <div class="sec-head"><h3>Фразы-помощники</h3></div>
    <div class="phrases">
      ${h.phrases.map(p => `<div class="phrase"><span class="en">${esc(p.en)}</span><span class="ph-ru">${esc(p.ru)}</span></div>`).join("")}
    </div>

    <div class="sec-head"><h3>Письменная часть</h3><span class="small muted">образцы — после своей попытки</span></div>
    <div class="hwlist">
      ${h.writing.map((w, i) => `<div class="hwq">
        <div class="hwq-head"><span class="hwq-n">${i + 1}</span><span class="hwq-q">${esc(w.q)}</span></div>
        <textarea class="hwans" data-i="${i}" rows="2" placeholder="I'd rather … because …">${esc(ans[i] || "")}</textarea>
        <div class="hwq-foot">
          <button class="btn quiet hwmodel-btn" data-act="hwmodel" data-i="${i}" data-id="${h.id}">Показать образец</button>
          <span class="small muted hw-hint">${esc(w.hint || "")}</span>
        </div>
        <div class="hwmodel" id="hwmodel-${i}" hidden>
          <div class="en">${esc(w.model)}</div>
          <div class="ph-ru">${esc(w.modelRu)}</div>
        </div>
      </div>`).join("")}
    </div>
  </div>`;
}

function hwViewExport(id) {
  const h = hwById(id);
  if (!h) { route = { name: "homework" }; return hwViewList(); }
  const text = hwExportText(h);
  const done = hwAnswered(id);
  return `<div class="wrap">
    <div class="head-row">
      <button class="back" data-act="hwopen" data-id="${id}">‹ К листу</button>
      <span class="spacer"></span><span>${done} из ${h.writing.length} написано</span>
    </div>
    <h1 style="margin-top:14px">Сдать домашку</h1>
    <p class="lead">Готовый текст: можно скопировать в Kami или сохранить файлом и отправить репетитору.</p>

    <div class="row" style="margin-top:16px;flex-wrap:wrap">
      <button class="btn primary" data-act="hwcopy" data-id="${id}">Скопировать текст</button>
      <button class="btn ghost" data-act="hwsave" data-id="${id}">Скачать .txt</button>
      <button class="btn ghost" data-act="hwsavehtml" data-id="${id}">Скачать для печати (HTML)</button>
      <button class="btn ghost" data-act="hwprint" data-id="${id}">Печать / PDF</button>
    </div>

    <div class="qcard" style="margin-top:18px">
      <div class="qtype">Текст для сдачи</div>
      <textarea class="hwout" id="hwout" rows="18" spellcheck="false">${esc(text)}</textarea>
    </div>
    <p class="small muted" style="margin-top:12px">В Kami вставьте текст в текстовое поле листа — вопросы уже пронумерованы так же, как в PDF.</p>
  </div>`;
}

/* ───────── события ───────── */
document.addEventListener("change", e => {
  if (e.target && e.target.id === "hwfile") hwUpload(e.target.files && e.target.files[0]);
});

document.addEventListener("input", e => {
  if (e.target && e.target.classList && e.target.classList.contains("hwans")) {
    const i = Number(e.target.dataset.i);
    const id = route.id;
    if (!id) return;
    hwAnswers(id)[i] = e.target.value;
    save();
  }
});

document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const a = t.dataset.act;
  if (!/^hw/.test(a)) return;

  if (a === "hwopen") { route = { name: "hwset", id: t.dataset.id }; render(); }
  else if (a === "hwdrill") {
    const h = hwById(t.dataset.id);
    if (h) startLesson(h.id);
  }
  else if (a === "hwtheory") { hwTheoryOpen = !hwTheoryOpen; render(true); }
  else if (a === "hwexport") { route = { name: "hwexport", id: t.dataset.id }; render(); }
  else if (a === "hwmodel") {
    const box = document.getElementById("hwmodel-" + t.dataset.i);
    if (box) {
      const hidden = box.hasAttribute("hidden");
      if (hidden) box.removeAttribute("hidden"); else box.setAttribute("hidden", "");
      t.textContent = hidden ? "Скрыть образец" : "Показать образец";
    }
  }
  else if (a === "hwcopy") { const h = hwById(t.dataset.id); hwCopy(hwExportText(h)); }
  else if (a === "hwsave") {
    const h = hwById(t.dataset.id);
    hwSaveFile(h.id + "-answers.txt", hwExportText(h));
  }
  else if (a === "hwsavehtml") {
    const h = hwById(t.dataset.id);
    hwSaveFile(h.id + "-answers.html", hwExportHtml(h), "text/html;charset=utf-8");
  }
  else if (a === "hwprint") { const h = hwById(t.dataset.id); hwPrint(h); }
});

/* «Правило» в тренировке по домашке: своей теории у урока нет, берём теорию листа */
document.addEventListener("click", e => {
  const t = e.target.closest('[data-act="rule"]');
  if (!t || !sess || !sess.lessonId) return;
  const hw = HOMEWORK.find(h => h.id === sess.lessonId);
  if (!hw) return;
  e.stopImmediatePropagation();
  ruleOpen = false;
  route = { name: "hwset", id: hw.id };
  sess = null;
  hwTheoryOpen = true;
  render();
}, true);
