@echo off
setlocal
cd /d "%~dp0"
echo This OPTIONAL command connects hosted journal synchronization.
echo To start the local apps, use START_LOCAL_SUITE.cmd instead.
echo The file picker wants Svobodaverse_Laptop_Connection.json from hosted HeartStone.
echo Cancel the picker if you do not have that file. Local apps do not need it.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0windows\Connect-Hosted.ps1"
if errorlevel 1 pause
