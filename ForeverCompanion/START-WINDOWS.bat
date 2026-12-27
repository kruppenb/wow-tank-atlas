@echo off
setlocal
cd /d "%~dp0"
if not defined FOREVER_DATA_DIR if not exist "friends.sqlite3" set "FOREVER_DATA_DIR=%LOCALAPPDATA%\ForeverCompanion"
py -3 sync.py serve %*
pause
