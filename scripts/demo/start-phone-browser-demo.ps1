# Demo en el movil — funciona en navegador (Safari/Chrome) sin Expo Go.
# Uso: pnpm demo:phone
# Abre http://TU_IP:8088 en el telefono (misma WiFi).

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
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
  if (-not $ip) { return "localhost" }
  return $ip
}

function Stop-DemoPorts {
  foreach ($port in @(8088, 3001)) {
    Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
      ForEach-Object {
        $proc = Get-Process -Id $_.OwningProcess -ErrorAction SilentlyContinue
        if ($proc -and ($proc.ProcessName -match 'node|expo')) {
          Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
        }
      }
  }
  Start-Sleep -Seconds 1
}

$lanIp = Get-LanIp
$apiUrl = "http://${lanIp}:3001/api/v1"
$webUrl = "http://${lanIp}:8088"

Write-Host ""
Write-Host "=== Creaap Demo Telefono (Navegador) ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Abre en Safari o Chrome del movil:" -ForegroundColor Green
Write-Host "  $webUrl" -ForegroundColor Yellow
Write-Host ""
Write-Host "Cuenta demo: demo@creaap.app / demo12345" -ForegroundColor Green
Write-Host ""

Stop-DemoPorts

Set-Location $Root

try {
  $null = Invoke-WebRequest -Uri "http://127.0.0.1:3001/api/v1/auth/supabase/status" -UseBasicParsing -TimeoutSec 2
  Write-Host "API OK en :3001" -ForegroundColor DarkGreen
} catch {
  Write-Host "Iniciando API ..." -ForegroundColor Cyan
  Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$Root'; `$env:CREAAP_DEMO='1'; pnpm dev:api" -WindowStyle Normal
  Start-Sleep -Seconds 12
}

$env:EXPO_PUBLIC_API_URL = $apiUrl
$env:CREAAP_DEMO = "1"

Set-Location $Mobile
Write-Host "Generando build web (1-2 min) ..." -ForegroundColor Cyan
pnpm exec expo export -p web --clear 2>&1 | Select-Object -Last 5

# SPA fallback para rutas de expo-router (/login, /welcome, etc.)
$serveCfg = Join-Path $Mobile "public\serve.json"
if (Test-Path $serveCfg) {
  Copy-Item $serveCfg (Join-Path $Mobile "dist\serve.json") -Force
}

Write-Host ""
Write-Host "Sirviendo en $webUrl ..." -ForegroundColor Cyan
Write-Host "Firewall: permite Node.js en red privada si no carga." -ForegroundColor Yellow
Write-Host ""

pnpm exec serve dist -l tcp://0.0.0.0:8088 -s
