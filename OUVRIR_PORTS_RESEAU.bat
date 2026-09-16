@echo off
echo ============================================================
echo  JARVIS - Ouverture des ports reseau (Pare-feu Windows)
echo ============================================================
echo.

net session >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Ce script doit etre lance en ADMINISTRATEUR.
    pause
    exit /b 1
)

echo [1/3] Suppression des anciennes regles...
netsh advfirewall firewall delete rule name="JARVIS HTTP Mobile 8000" >nul 2>&1
netsh advfirewall firewall delete rule name="JARVIS HTTP Mobile 8080" >nul 2>&1
netsh advfirewall firewall delete rule name="JARVIS HTTP 80" >nul 2>&1
netsh advfirewall firewall delete rule name="JARVIS WebSocket 8765" >nul 2>&1

echo [2/3] Ouverture des ports HTTP (8000, 80, 8080)...
netsh advfirewall firewall add rule name="JARVIS HTTP Mobile 8000" dir=in action=allow protocol=TCP localport=8000 profile=private,domain
netsh advfirewall firewall add rule name="JARVIS HTTP 80" dir=in action=allow protocol=TCP localport=80 profile=private,domain
netsh advfirewall firewall add rule name="JARVIS HTTP Mobile 8080" dir=in action=allow protocol=TCP localport=8080 profile=private,domain

echo [3/3] Ouverture port 8765 (WebSocket)...
netsh advfirewall firewall add rule name="JARVIS WebSocket 8765" dir=in action=allow protocol=TCP localport=8765 profile=private,domain

echo.
echo TERMINE ! Relancez JARVIS et testez depuis le telephone.
pause
