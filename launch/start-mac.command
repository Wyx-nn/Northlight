#!/bin/sh
# Northlight: serve this folder on http://127.0.0.1:8000/ and open the browser. Close this window to stop.
cd "$(dirname "$0")/.." || exit 1
(sleep 1; open "http://127.0.0.1:8000/") &
exec python3 -m http.server 8000 --bind 127.0.0.1
