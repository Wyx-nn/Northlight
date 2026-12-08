@echo off
rem Northlight: serve this folder on http://127.0.0.1:8000/ and open the browser. Close this window to stop.
cd /d "%~dp0\.."
start "" "http://127.0.0.1:8000/"
where py >nul 2>nul && (py -3 -m http.server 8000 --bind 127.0.0.1) || (python -m http.server 8000 --bind 127.0.0.1)
pause
