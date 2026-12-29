@echo off
setlocal
cd /d "%~dp0"
set "url=http://127.0.0.1:18763/ai.html"
curl.exe -fs --max-time 2 "%url%" >nul
if not errorlevel 1 goto open
start "FU Study Studio - keep running" /min "C:\Program Files\nodejs\node.exe" "%~dp0server.mjs"
for /l %%i in (1,1,12) do (
  curl.exe -fs --max-time 2 "%url%" >nul
  if not errorlevel 1 goto open
  ping -n 2 127.0.0.1 >nul
)
echo FU Study Studio failed to start. Please check Node.js and port 18763.
pause
exit /b 1
:open
start "" "%url%"
