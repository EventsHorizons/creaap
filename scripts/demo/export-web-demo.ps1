# Exporta build web estático (PWA) para probar en navegador móvil
# Uso: pnpm demo:export:web

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$Mobile = Join-Path $Root "apps\mobile"

function Get-LanIp {
  $ip = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object {
      $_.IPAddress -notlike "127.*" -and
      $_.IPAddress -notlike "169.254.*"
    } |
    Select-Object -First 1 -ExpandProperty IPAddress
  if (-not $ip) { return "localhost" }
  return $ip
}

$lanIp = Get-LanIp
$apiUrl = "http://${lanIp}:3001/api/v1"

Write-Host ""
Write-Host "=== Export Web Demo ===" -ForegroundColor Cyan
Write-Host "API URL embebida en el build: $apiUrl"
Write-Host ""

$env:EXPO_PUBLIC_API_URL = $apiUrl
$env:CREAAP_DEMO = "1"

Set-Location $Mobile
pnpm exec expo export -p web --clear

$dist = Join-Path $Mobile "dist"
Write-Host ""
Write-Host "Build generado en: $dist" -ForegroundColor Green
Write-Host ""
Write-Host "Para probar en el móvil:" -ForegroundColor Cyan
Write-Host "  1. pnpm dev:api   (en otra terminal, API en 0.0.0.0:3001)"
Write-Host "  2. cd apps/mobile && npx serve dist -l tcp://0.0.0.0:8081 -s"
Write-Host "  3. Abrir en el teléfono: http://${lanIp}:8081"
Write-Host "  4. (Opcional) Instalar como PWA desde el menú del navegador"
Write-Host ""

Set-Location $Root
