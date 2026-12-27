@echo off
cd /d "%~dp0"
if not exist node_modules\markdown-it\dist\browser\markdown-it.umd.min.js (
  call npm ci --ignore-scripts || (pause & exit /b 1)
)
start "" "%~dp0index.html"
