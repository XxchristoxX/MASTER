@echo off
:: ======================================================
::   J.A.R.V.I.S - Lanceur de Secours (Python Integre)
::   Site : www.techenclair.fr
:: ======================================================
title J.A.R.V.I.S - Lanceur Secours
chcp 65001 >nul
cd /d "%~dp0"

echo ======================================================
echo   J.A.R.V.I.S - DEMARRAGE VERSION DE SECOURS
echo   (Utilisation de l'environnement Python embarque)
echo ======================================================
echo(

if not exist "python_embed\python.exe" goto error_no_python

echo [SYSTEME] Verification du fichier de configuration...
if not exist "jarvis_config.json" echo { "mic_device_index": null } > "jarvis_config.json"

echo [SYSTEME] Lancement de l'assistant J.A.R.V.I.S...
"python_embed\python.exe" main2.py
if %errorlevel% neq 0 goto error_runtime

exit /b

:error_no_python
echo [ERREUR] Le dossier de secours "python_embed" est introuvable.
echo Si vous avez installe la version classique, utilisez "DEMARRER_JARVIS.bat".
echo Sinon, reinstallez JARVIS via l'installateur complet (Secours).
echo(
pause
exit /b

:error_runtime
echo(
echo [ERREUR] Jarvis s'est arrete de maniere inattendue (code retour: %errorlevel%).
pause
exit /b
