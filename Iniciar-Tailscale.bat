@echo off
setlocal
title Ingeniero Legal - Modo celular (Tailscale)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-tailscale.ps1"
if errorlevel 1 (
  echo.
  echo No se pudo iniciar el modo celular. Revisa los mensajes anteriores.
  pause
  endlocal
  exit /b 1
)
endlocal
exit /b 0
