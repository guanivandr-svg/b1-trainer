/* Адрес сервера синхронизации и приёма домашки (Cloudflare Worker, бесплатный тариф).
   Воркер раздаёт /api/sync и /api/homework (Durable Objects, SQLite). */
window.SYNC_BASE = "https://b1-trainer.guanivandr.workers.dev";
