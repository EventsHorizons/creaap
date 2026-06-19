# Abre el puerto 3001 en Windows Firewall para que el teléfono alcance la API
# Ejecutar como Administrador: powershell -ExecutionPolicy Bypass -File scripts/open-api-firewall.ps1

$ErrorActionPreference = 'Stop'
$ruleName = 'Creaap API (3001)'

$existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "Regla '$ruleName' ya existe." -ForegroundColor Green
  exit 0
}

New-NetFirewallRule `
  -DisplayName $ruleName `
  -Direction Inbound `
  -Action Allow `
  -Protocol TCP `
  -LocalPort 3001 `
  -Profile Private, Domain | Out-Null

Write-Host "Firewall: puerto 3001 abierto para red privada." -ForegroundColor Green
