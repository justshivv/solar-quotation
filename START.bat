@echo off
title SS Solar Solutions - Quotation Maker
cd /d "%~dp0"

echo.
echo  ============================================
echo   SS SOLAR SOLUTIONS - Quotation Maker
echo  ============================================
echo.

set "NODE_PATH=C:\Program Files\nodejs"
if exist "%NODE_PATH%\node.exe" (
    set "PATH=%NODE_PATH%;%PATH%"
)

where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo  ERROR: Node.js is not installed!
    echo  Download from: https://nodejs.org  ^(LTS version^)
    pause & exit /b 1
)
echo  Node.js: & node --version

:: Clean old failed install (had better-sqlite3 which needed Visual Studio)
if exist "node_modules\better-sqlite3" (
    echo  Removing old incompatible modules...
    rmdir /s /q node_modules 2>nul
)

if not exist "node_modules\" (
    echo  Installing server dependencies...
    call npm install
    if %ERRORLEVEL% NEQ 0 ( echo  ERROR: npm install failed & pause & exit /b 1 )
)

if not exist "client\node_modules\" (
    echo  Installing client dependencies...
    pushd client
    call npm install
    popd
    if %ERRORLEVEL% NEQ 0 ( echo  ERROR: client npm install failed & pause & exit /b 1 )
)

echo.
echo  Starting backend server on port 3001...
start "SS Solar - Backend" /min cmd /c "node server/index.js"
timeout /t 2 /nobreak >nul

echo  Starting frontend on port 5173...
echo  Open: http://localhost:5173
echo.
pushd client
call npm run dev
popd
pause
