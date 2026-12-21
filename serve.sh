#!/bin/bash
# Локальный сервер для iPhone: Mac и телефон должны быть в одной Wi-Fi.
# Запуск: ./serve.sh [порт]   Остановка: Ctrl+C

cd "$(dirname "$0")/web" || exit 1

PORT="${1:-8765}"
START="$PORT"
while lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do
  PORT=$((PORT+1))
  [ $((PORT - START)) -gt 20 ] && { echo "Не нашёл свободный порт"; exit 1; }
done

# адреса Wi-Fi (en0/en1), без падения если интерфейса нет
IPS=""
for ifc in en0 en1 en2; do
  ip=$(ipconfig getifaddr "$ifc" 2>/dev/null || true)
  [ -n "$ip" ] && IPS="$IPS $ip"
done

echo ""
echo "  B1 Trainer — локальная версия"
echo "  ─────────────────────────────"
if [ "$PORT" != "$START" ]; then
  echo "  Порт $START был занят — работаю на $PORT."
fi
if [ -z "$IPS" ]; then
  echo "  Не вижу Wi-Fi-адрес. Проверьте, что Mac в сети."
else
  echo "  Откройте на iPhone в Safari:"
  for ip in $IPS; do echo "    http://$ip:$PORT/"; done
  echo ""
  echo "  Потом: Поделиться → «На экран Домой» — и приложение"
  echo "  будет открываться с иконки, без адресной строки."
fi
echo "  На этом Mac: http://localhost:$PORT/"
echo "  Остановить: Ctrl+C"
echo ""

exec python3 -m http.server "$PORT" --bind 0.0.0.0
