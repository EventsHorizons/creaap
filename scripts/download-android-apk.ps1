# Espera el build EAS y descarga el APK a apps/mobile/builds/
# Uso: pnpm download:android:apk [build-id]

param([string]$BuildId = "")

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
$Mobile = Join-Path $Root "apps\mobile"
$OutDir = Join-Path $Mobile "builds"
$ApkPath = Join-Path $OutDir "creaap-preview.apk"

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

if (-not $BuildId) {
  Push-Location $Mobile
  try {
    $listRaw = cmd /c "npx eas-cli build:list --platform android --limit 1 --json --non-interactive 2>nul"
    if ($listRaw) {
      $latest = ($listRaw | ConvertFrom-Json)[0]
      if ($latest.id) { $BuildId = $latest.id }
    }
  } finally {
    Pop-Location
  }
  if (-not $BuildId) {
    Write-Host "No se encontró build. Pasa el ID: pnpm download:android:apk -- <build-id>" -ForegroundColor Red
    exit 1
  }
}

function Get-EasBuild([string]$Id) {
  Push-Location $Mobile
  try {
    $raw = cmd /c "npx eas-cli build:view $Id --json 2>nul"
    if (-not $raw) { return $null }
    return ($raw | ConvertFrom-Json)
  } finally {
    Pop-Location
  }
}

Write-Host "Build ID: $BuildId" -ForegroundColor Yellow
Write-Host "Dashboard: https://expo.dev/accounts/aereens/projects/creaap/builds/$BuildId" -ForegroundColor DarkGray
Write-Host ""

for ($i = 1; $i -le 60; $i++) {
  $build = Get-EasBuild $BuildId
  if (-not $build) {
    Write-Host "[$i] error leyendo estado"
    Start-Sleep -Seconds 30
    continue
  }
  $status = $build.status
  Write-Host "[$i] $status"

  if ($status -eq "FINISHED") {
    $url = $build.artifacts.buildUrl
    if (-not $url) {
      Write-Host "Build terminado. Descarga desde expo.dev" -ForegroundColor Yellow
      exit 0
    }
    Write-Host "Descargando APK ..." -ForegroundColor Green
    Invoke-WebRequest -Uri $url -OutFile $ApkPath -UseBasicParsing
    Write-Host ""
    Write-Host "APK listo:" -ForegroundColor Green
    Write-Host "  $ApkPath" -ForegroundColor Yellow
    exit 0
  }

  if ($status -eq "ERRORED" -or $status -eq "CANCELED") {
    Write-Host "Build fallo: $status" -ForegroundColor Red
    exit 1
  }

  Start-Sleep -Seconds 30
}

Write-Host "Timeout. Revisa: https://expo.dev/accounts/aereens/projects/creaap/builds/$BuildId" -ForegroundColor Yellow
exit 1
