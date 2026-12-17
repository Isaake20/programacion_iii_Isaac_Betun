#!/usr/bin/env bash
# Abre VS Code y Postman, y enciende la API.
# Uso: bash abrir.sh
cd "$(dirname "$0")" || exit 1

echo "Abriendo VS Code y Postman..."
code . >/dev/null 2>&1 &
setsid postman >/dev/null 2>&1 &

if ! pg_isready -q -h localhost -p 5432; then
  echo "PostgreSQL está apagado. Enciéndelo con: sudo systemctl start postgresql"
  exit 1
fi

if curl -s --max-time 3 http://localhost:3000/api | grep -q "Hello World"; then
  echo "La API ya estaba encendida: http://localhost:3000/api"
else
  echo "Encendiendo la API (no cierres esta terminal)..."
  npm run start:dev
fi
