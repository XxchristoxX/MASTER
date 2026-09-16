@echo off
chcp 65001 >nul 2>&1
TITLE J.A.R.V.I.S - Systeme Assistant
COLOR 0B
cd /d "%~dp0"

echo ======================================================
echo           INITIALISATION DE J.A.R.V.I.S
echo ======================================================
echo.
echo [SYSTEME] Chargement de l'environnement Python...
echo [SYSTEME] Activation du serveur Web et de l'IA...
echo.

:: Utilisation du venv local cree par l'installation
".\venv\Scripts\python.exe" "main2.py"

echo.
echo [INFO] JARVIS s'est arrete.
pause
