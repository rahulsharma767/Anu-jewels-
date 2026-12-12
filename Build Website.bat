@echo off
title Anu Jewels - Build
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto nonode

if exist "node_modules" goto build
echo Installing packages - first run only, this takes a minute...
call npm install
if errorlevel 1 goto failed

:build
echo Building the website...
call npm run build
if errorlevel 1 goto failed
echo.
echo Done. The finished site is dist\index.html - one file with everything inside.
echo Upload the dist folder to any web host, or open it with "START HERE - Open Website.bat".
pause
exit /b 0

:nonode
echo Node.js is not installed. Install the LTS version from https://nodejs.org and run this file again.
start "" "https://nodejs.org/"
pause
exit /b 1

:failed
echo Something went wrong. Scroll up to see the error.
pause
exit /b 1
