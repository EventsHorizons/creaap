# Prepara demo@creaap.app para pruebas (sync Supabase + confirmar email + verificar)
# Uso: pnpm demo:auth

$ErrorActionPreference = "Stop"
$Root = Resolve-Path (Join-Path $PSScriptRoot "../..")
Set-Location $Root

Write-Host ""
Write-Host "=== Preparar cuenta demo ===" -ForegroundColor Cyan
Write-Host ""

pnpm db:sync-demo-supabase

$demoEmails = @('demo@creaap.app', 'lucia@creaap.app', 'pablo@creaap.app')
foreach ($e in $demoEmails) {
  node scripts/confirm-supabase-email.mjs $e
}

node scripts/verify-supabase-auth.mjs


Write-Host ""
Write-Host "Login en la app:" -ForegroundColor Green
Write-Host "  Email:    demo@creaap.app" -ForegroundColor Yellow
Write-Host "  Password: demo12345" -ForegroundColor Yellow
Write-Host ""
Write-Host "Requisito: pnpm dev:api corriendo en :3001" -ForegroundColor DarkGray
Write-Host ""
