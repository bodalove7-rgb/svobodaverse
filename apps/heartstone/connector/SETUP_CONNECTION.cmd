@echo off
cd /d "%~dp0"
node setup-connection.cjs %*
echo.
pause
