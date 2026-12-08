#!/bin/sh
# Northlight: serve this folder on http://127.0.0.1:8000/ and open the browser. Ctrl+C to stop.
cd "$(dirname "$0")/.." || exit 1
(sleep 1; xdg-open "http://127.0.0.1:8000/" >/dev/null 2>&1 || true) &
exec python3 -m http.server 8000 --bind 127.0.0.1
