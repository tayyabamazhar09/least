@echo off
setlocal
cd /d "%~dp0"
set "STORE_FILE=%~dp0index.html"

if not exist "%STORE_FILE%" (
  echo Could not find index.html in this folder.
  pause
  exit /b 1
)

if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%STORE_FILE%"
  exit /b 0
)

if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
  start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%STORE_FILE%"
  exit /b 0
)

if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" (
  start "" "%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%STORE_FILE%"
  exit /b 0
)

echo Browser not found automatically.
echo Open Microsoft Edge, then press Ctrl+O and choose index.html from this folder.
pause
