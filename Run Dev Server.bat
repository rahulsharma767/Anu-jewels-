@echo off
title Anu Jewels - Dev Server
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto nonode

if exist "node_modules" goto run
echo Installing packages - first run only, this takes a minute...
call npm install
if errorlevel 1 goto failed

:run
echo.
echo Starting the dev server. Your browser opens at http://localhost:5173
echo Edit files in the src folder and the page updates live.
echo Close this window or press Ctrl+C to stop.
echo.
call npm run dev
pause
exit /b 0

:nonode
echo Node.js is not installed on this computer.
echo Install the LTS version from https://nodejs.org and run this file again.
echo To just view the website, double-click "START HERE - Open Website.bat" - it needs nothing installed.
start "" "https://nodejs.org/"
pause
exit /b 1

:failed
echo npm install failed. Check your internet connection and try again.
pause
exit /b 1
