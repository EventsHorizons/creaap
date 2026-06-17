# Setup script — requires Docker Desktop running
Write-Host "Creaap setup..." -ForegroundColor Cyan

docker compose up -d postgres
if ($LASTEXITCODE -ne 0) {
  Write-Host "ERROR: Start Docker Desktop first, then re-run: pnpm setup" -ForegroundColor Red
  exit 1
}

Start-Sleep -Seconds 3
pnpm db:push
pnpm db:seed

Write-Host ""
Write-Host "Setup complete!" -ForegroundColor Green
Write-Host "  API:    pnpm dev:api     -> http://localhost:3001"
Write-Host "  Mobile: pnpm dev:mobile"
Write-Host "  Web:    pnpm dev:web      -> http://localhost:3000"
Write-Host "  Admin:  pnpm dev:admin    -> http://localhost:3002"
Write-Host ""
Write-Host "  Demo:  demo@creaap.app / demo12345"
Write-Host "  Admin: admin@creaap.app / admin12345"
