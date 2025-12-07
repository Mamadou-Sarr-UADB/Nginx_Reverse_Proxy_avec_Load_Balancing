@echo off
cls
echo.
echo ============================================
echo    LANCEMENT NGINX REVERSE PROXY
echo ============================================
echo.

:CHECK_DOCKER
echo Verification de Docker Desktop...
docker ps >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERREUR] Docker Desktop n'est pas pret !
    echo.
    echo Veuillez :
    echo 1. Verifier que Docker Desktop est lance
    echo 2. Attendre que l'icone Docker soit VERTE
    echo 3. Relancer ce script
    echo.
    pause
    exit /b 1
)

echo [OK] Docker est pret !
echo.

echo Construction et demarrage des services...
docker-compose up -d --build

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================
    echo    PROJET LANCE AVEC SUCCES !
    echo ============================================
    echo.
    echo Acces au projet :
    echo   - HTTPS : https://localhost
    echo   - Page  : https://localhost/page
    echo.
    echo Commandes utiles :
    echo   - Logs  : docker-compose logs -f
    echo   - Stop  : docker-compose down
    echo.
) else (
    echo.
    echo [ERREUR] Le lancement a echoue
    echo.
)

pause
