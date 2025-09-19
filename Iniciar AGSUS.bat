@echo off
ECHO ======================================================
ECHO    INICIANDO SERVIDORES AGSUS EM SEGUNDO PLANO
ECHO ======================================================

REM Verifica se os servidores ja estao a correr e encerra-os
taskkill /F /IM node.exe /T > nul
taskkill /F /IM python.exe /T > nul
ECHO Processos anteriores (se existentes) foram encerrados.

REM Inicia o servidor backend em segundo plano (sem janela)
ECHO Iniciando Backend (Flask)...
cd backend
start /B python app.py
cd ..

REM Inicia o servidor frontend em segundo plano (sem janela)
ECHO Iniciando Frontend (React)...
cd frontend
start /B npm start
cd ..

ECHO.
ECHO Aguardando os servidores ficarem prontos (aprox. 15 segundos)...
timeout /t 15 /nobreak > nul

ECHO Abrindo a aplicacao no seu navegador em http://localhost:3001
start http://localhost:3001

ECHO.
ECHO Processo concluido!
ECHO.
ECHO IMPORTANTE: Os servidores estao a executar em segundo plano.
ECHO Para os parar, execute o ficheiro 'parar_projeto.bat'.

exit