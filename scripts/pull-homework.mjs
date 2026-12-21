// Забирает PDF-домашки, загруженные с телефона/браузера, из inbox воркера
// в ~/B1Trainer/homework/inbox и удаляет их с сервера.
// Запуск: node scripts/pull-homework.mjs [code]   (по умолчанию общий inbox B1INBX)
import fs from "node:fs";
import path from "node:path";

const BASE = "https://b1-trainer.guanivandr.workers.dev";
const CODE = (process.argv[2] || process.env.HW_INBOX_CODE || "B1INBX").toUpperCase();
const OUT = path.resolve(new URL("../homework/inbox", import.meta.url).pathname);

fs.mkdirSync(OUT, { recursive: true });

const listUrl = `${BASE}/api/homework?code=${encodeURIComponent(CODE)}`;
const listRes = await fetch(listUrl);
if (!listRes.ok) {
  console.error("list failed:", listRes.status, await listRes.text());
  process.exit(1);
}
const list = await listRes.json();
const items = list.items || [];
if (!items.length) {
  console.log("inbox пуст (code " + CODE + ")");
  process.exit(0);
}

for (const it of items) {
  const one = await (await fetch(`${BASE}/api/homework?code=${encodeURIComponent(CODE)}&id=${encodeURIComponent(it.id)}`)).json();
  if (!one || !one.data) {
    console.error("no data for", it.name, one);
    continue;
  }
  const safe = String(it.name || "homework.pdf").replace(/[^\w.\- ()]+/g, "_");
  const file = path.join(OUT, safe);
  fs.writeFileSync(file, Buffer.from(one.data, "base64"));
  console.log("saved", file, "(" + it.size + " bytes)");
  await fetch(`${BASE}/api/homework?code=${encodeURIComponent(CODE)}&id=${encodeURIComponent(it.id)}`, { method: "DELETE" });
}
