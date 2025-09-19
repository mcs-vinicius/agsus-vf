@echo off
ECHO ======================================================
ECHO      PARANDO SERVIDORES AGSUS (BACKEND E FRONTEND)
ECHO ======================================================

taskkill /F /IM node.exe /T > nul
taskkill /F /IM python.exe /T > nul

ECHO.
ECHO Servidores encerrados com sucesso!
ECHO.
pause