@echo off
setlocal
set "SVO_NODE="
for /f "delims=" %%N in ('where node.exe 2^>nul') do call :tryNode "%%N"
if not defined SVO_NODE if exist "%ProgramFiles%\nodejs\node.exe" call :tryNode "%ProgramFiles%\nodejs\node.exe"
if not defined SVO_NODE if exist "%LOCALAPPDATA%\Programs\nodejs\node.exe" call :tryNode "%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not defined SVO_NODE (
  echo No installed Node 22+ was found in PATH or the standard Node folders.
  echo Use a supported Node LTS from https://nodejs.org and reopen this launcher.
  exit /b 1
)
if not exist "%~dp0%~1" (
  echo The requested connector script is missing from this folder.
  exit /b 1
)
echo Using Node: %SVO_NODE%
"%SVO_NODE%" "%~dp0%~1"
exit /b %errorlevel%
:tryNode
if defined SVO_NODE exit /b 0
echo Checking Node: %~1
"%~1" --version
"%~1" -e "process.exit(Number(process.versions.node.split('.')[0]) >= 22 ? 0 : 1)" >nul 2>&1
if not errorlevel 1 set "SVO_NODE=%~1"
exit /b 0
