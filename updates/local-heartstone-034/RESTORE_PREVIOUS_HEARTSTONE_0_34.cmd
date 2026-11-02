@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Keep this message for Svobuilder.
  pause
  exit /b 1
)
node "%~dp0update.cjs" --restore
if errorlevel 1 (
  echo Update stopped. Review the message above.
  pause
  exit /b 1
)
pause
