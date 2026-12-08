@echo off
rem Starts the Lab 9 server, runs the Postman tests with Newman, saves results, stops the server.
cd /d "%~dp0.."
if not exist node_modules call npm install
start "lab9-server" /min cmd /c "node server.js > postman\server-log.txt 2>&1"
timeout /t 15 /nobreak >nul
call npx -y newman run "postman\Lab 9 Books API.postman_collection.json" --reporters cli --disable-unicode --color off > postman\test-results.txt 2>&1
taskkill /fi "WINDOWTITLE eq lab9-server*" /t /f >nul 2>&1
type postman\test-results.txt
echo.
echo Server log:
type postman\server-log.txt
pause
