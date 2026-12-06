@echo off
setlocal
cd /d "%~dp0"
docker info >nul 2>&1
if errorlevel 1 (
    docker desktop start --timeout 120
    if errorlevel 1 goto failed
)
if not defined WOW_ROOT set "WOW_ROOT=%ProgramFiles(x86)%\World of Warcraft\_forever_"
set "addonConfig="
if exist "%WOW_ROOT%\Interface\AddOns\ForeverCompanion\ForeverCompanion.toc" if exist "%WOW_ROOT%\WTF\Account\" set "addonConfig=-f compose.addon.yaml"
docker compose -f compose.yaml %addonConfig% up -d --build --wait --wait-timeout 90 dashboard
if errorlevel 1 goto failed
start "" "http://127.0.0.1:8765/#friends"
exit /b 0

:failed
echo Forever Companion could not start. See the Docker message above.
pause
exit /b 1
