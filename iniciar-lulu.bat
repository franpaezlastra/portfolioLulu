@echo off
title Lulu Portfolio - Dev + Ngrok

:: Ir a la carpeta del proyecto
cd /d "C:\Users\NEW GAME\Desktop\TodoFran\lulu-portfolio\lulu-portfolio"

:: Iniciar Vite en una terminal nueva
start cmd /k "npm run dev"

:: Esperar 3 segundos antes de abrir ngrok
timeout /t 3

:: Iniciar ngrok en otra terminal
start cmd /k "ngrok http 5173"
