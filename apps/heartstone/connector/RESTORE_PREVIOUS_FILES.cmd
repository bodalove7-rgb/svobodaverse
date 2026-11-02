@echo off
cd /d "%~dp0"
set /p SVO_LINKED_BACKUP=Paste the backup folder printed by the update: 
node restore.cjs "%SVO_LINKED_BACKUP%"
echo.
pause
