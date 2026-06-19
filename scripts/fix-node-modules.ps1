# Repara node_modules corrupto (OneDrive / pnpm ENOENT).
# Uso: powershell -ExecutionPolicy Bypass -File scripts/fix-node-modules.ps1

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot

Write-Host ""
Write-Host "=== Reparar node_modules Creaap ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Cierra Expo/Metro y pausa OneDrive si los installs fallan con ENOENT." -ForegroundColor Yellow
Write-Host ""

Set-Location $Root

if (Test-Path "node_modules") {
  Write-Host "Eliminando node_modules ..." -ForegroundColor DarkYellow
  Remove-Item -Recurse -Force "node_modules" -ErrorAction Stop
}

Get-ChildItem -Path . -Filter "node_modules" -Recurse -Directory -ErrorAction SilentlyContinue |
  Where-Object { $_.FullName -match "\\apps\\|\\packages\\" } |
  ForEach-Object {
    Write-Host "Eliminando $($_.FullName) ..." -ForegroundColor DarkGray
    Remove-Item -Recurse -Force $_.FullName -ErrorAction SilentlyContinue
  }

Write-Host "pnpm install (puede tardar varios minutos) ..." -ForegroundColor Cyan
pnpm install
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Install fallo. Prueba:" -ForegroundColor Red
  Write-Host "  1. Pausar sincronizacion OneDrive en esta carpeta" -ForegroundColor White
  Write-Host "  2. Ejecutar de nuevo: pnpm install" -ForegroundColor White
  Write-Host "  3. Mover el proyecto fuera de OneDrive si persiste" -ForegroundColor White
  exit 1
}

$codegenFile = Join-Path $Root "node_modules\@react-native\codegen\lib\generators\components\GenerateComponentDescriptorCpp.js"
if (-not (Test-Path $codegenFile)) {
  Write-Host "ERROR: @react-native/codegen sigue incompleto." -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "OK — node_modules reparado." -ForegroundColor Green
Write-Host "Siguiente: pnpm demo:mobile" -ForegroundColor Green
Write-Host ""
