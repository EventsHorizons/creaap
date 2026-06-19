# Creaap — Demo movil: Expo Go + fallback navegador
# Uso: pnpm demo:mobile

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$Mobile = Join-Path $Root "apps\mobile"
$UseTunnel = $env:CREAAP_DEMO_TUNNEL -eq "1"

function Get-LanIp {
  $ip = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object {
      $_.IPAddress -notlike "127.*" -and
      $_.IPAddress -notlike "169.254.*" -and
      $_.PrefixOrigin -ne "WellKnown"
    } |
    Sort-Object InterfaceMetric |
    Select-Object -First 1 -ExpandProperty IPAddress
  if (-not $ip) { return "localhost" }
  return $ip
}

function Stop-CreaapMetro {
  Get-Process node, expo -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
  Start-Sleep -Seconds 2
}

function Remove-StaleMobileNodeModules {
  $stale = Join-Path $Mobile "node_modules\react-native"
  if (Test-Path $stale) {
    $ver = (Get-Content (Join-Path $stale "package.json") | ConvertFrom-Json).version
    $rootVer = (Get-Content (Join-Path $Root "node_modules\react-native\package.json") | ConvertFrom-Json).version
    if ($ver -ne $rootVer) {
      Write-Host "Eliminando react-native stale ($ver) en apps/mobile ..." -ForegroundColor DarkYellow
      Remove-Item -Recurse -Force (Join-Path $Mobile "node_modules") -ErrorAction SilentlyContinue
      Set-Location $Root
      pnpm install --prefer-offline 2>&1 | Out-Null
    }
  }
}

$lanIp = Get-LanIp
$apiUrl = "http://${lanIp}:3001/api/v1"
$browserUrl = "http://${lanIp}:8088"

Write-Host ""
Write-Host "=== Creaap Demo Movil ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "IP local: $lanIp"
Write-Host "API URL:  $apiUrl"
if ($UseTunnel) {
  Write-Host "Modo:     TUNNEL" -ForegroundColor Yellow
} else {
  Write-Host "Modo:     LAN (misma WiFi)" -ForegroundColor Green
}
Write-Host ""
Write-Host "Cuentas demo: demo@creaap.app / demo12345" -ForegroundColor Green
Write-Host ""
Write-Host "Si Expo Go falla, usa el navegador del movil:" -ForegroundColor Yellow
Write-Host "  pnpm demo:phone  ->  $browserUrl" -ForegroundColor Yellow
Write-Host ""

Stop-CreaapMetro
Remove-StaleMobileNodeModules

Set-Location $Root

$codegenFile = Join-Path $Root "node_modules\@react-native\codegen\lib\generators\components\GenerateComponentDescriptorCpp.js"
if (-not (Test-Path $codegenFile)) {
  Write-Host "ERROR: node_modules corrupto. Ejecuta: pnpm fix:node-modules" -ForegroundColor Red
  exit 1
}

$env:EXPO_PUBLIC_API_URL = $apiUrl
$env:CREAAP_DEMO = "1"
Remove-Item Env:CI -ErrorAction SilentlyContinue

try {
  $null = Invoke-WebRequest -Uri "http://127.0.0.1:3001/api/v1/auth/supabase/status" -UseBasicParsing -TimeoutSec 2
  Write-Host "API OK en :3001" -ForegroundColor DarkGreen
} catch {
  Write-Host "Iniciando API ..." -ForegroundColor Cyan
  Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Root'; `$env:CREAAP_DEMO='1'; pnpm dev:api" -WindowStyle Normal
  Start-Sleep -Seconds 12
}

Set-Location $Mobile

$expoArgs = @("start", "--port", "8081", "--clear")
if ($UseTunnel) { $expoArgs += "--tunnel" } else { $expoArgs += "--lan" }

Write-Host ""
Write-Host "=== EXPO GO ===" -ForegroundColor Cyan
Write-Host "URL manual: exp://${lanIp}:8081" -ForegroundColor Yellow
Write-Host "Expo Go debe estar actualizado (SDK 52)." -ForegroundColor Yellow
Write-Host "Firewall: permitir Node.js en red privada." -ForegroundColor Yellow
Write-Host ""

pnpm exec expo @expoArgs
