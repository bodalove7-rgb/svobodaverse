@echo off
if exist "%USERPROFILE%\Svobodaverse_Local_Suite\logs\startup-latest.log" (
  start "" notepad.exe "%USERPROFILE%\Svobodaverse_Local_Suite\logs\startup-latest.log"
) else (
  echo No saved server log yet. Run START_LOCAL_SUITE.cmd first.
  pause
)
