# Build APK Android de pruebas (EAS Cloud)
# Uso: pnpm build:android:preview
# Requisitos: cuenta Expo (gratis) + eas login

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Mobile = Join-Path $Root "apps\mobile"

function Get-LanIp {
  $ip = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object {
      $_.IPAddress -notlike "127.*" -and
      $_.IPAddress -notlike "169.254.*" -and
      $_.PrefixOrigin -ne "WellKnown"
    } |
    Sort-Object InterfaceMetric |
    Select-Object -First 1 -ExpandProperty IPAddress
  if (-not $ip) { return "192.168.0.5" }
  return $ip
}

Write-Host ""
Write-Host "=== Creaap - Build APK Android (preview) ===" -ForegroundColor Cyan
Write-Host ""

& (Join-Path $Root "scripts\generate-mobile-icons.ps1")

$lanIp = Get-LanIp
$apiUrl = "http://${lanIp}:3001/api/v1"

Write-Host ""
Write-Host "API embebida en el APK: $apiUrl" -ForegroundColor Yellow
Write-Host "Telefono y PC en la misma WiFi. API activa: pnpm dev:api" -ForegroundColor Yellow
Write-Host ""

npx eas-cli whoami 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "No estas logueado en Expo." -ForegroundColor Red
  Write-Host 'Ejecuta:  npx eas-cli login' -ForegroundColor White
  Write-Host 'Luego:    pnpm build:android:preview' -ForegroundColor White
  exit 1
}

Set-Location $Mobile

# Sincronizar IP en eas.json para el build en la nube
$easPath = Join-Path $Mobile "eas.json"
$easJson = Get-Content $easPath -Raw | ConvertFrom-Json
$easJson.build.preview.env.EXPO_PUBLIC_API_URL = $apiUrl
$easJson | ConvertTo-Json -Depth 10 | Set-Content $easPath -Encoding UTF8

$env:EXPO_PUBLIC_API_URL = $apiUrl
$env:CREAAP_DEMO = "1"

Write-Host "Iniciando EAS Build (APK) ..." -ForegroundColor Cyan
Write-Host "Tarda ~10-20 min en la nube de Expo." -ForegroundColor DarkGray
Write-Host ""

npx eas-cli build --platform android --profile preview --non-interactive

if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "Build fallo. Primera vez? Desde apps/mobile:" -ForegroundColor Red
  Write-Host '  npx eas-cli build:configure' -ForegroundColor White
  Write-Host '  npx eas-cli build --platform android --profile preview' -ForegroundColor White
  exit 1
}

Write-Host ""
Write-Host "Build enviado. Descarga el APK desde expo.dev o:" -ForegroundColor Green
Write-Host '  npx eas-cli build:list --platform android --limit 1' -ForegroundColor White
Write-Host ""
