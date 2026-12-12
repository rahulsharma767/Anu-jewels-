@echo off
title Anu Jewels - Website
cd /d "%~dp0"
if not exist "dist\index.html" goto nobuild
echo Opening the Anu Jewels website in your browser...
start "" "%~dp0dist\index.html"
exit /b 0

:nobuild
echo The finished website file dist\index.html was not found.
echo Double-click "Build Website.bat" first - it needs Node.js.
pause
exit /b 1
