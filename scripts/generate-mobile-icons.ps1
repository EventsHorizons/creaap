# Genera iconos minimos validos (1024x1024) para build Android/iOS
$ErrorActionPreference = "Stop"
$Assets = Join-Path (Split-Path -Parent $PSScriptRoot) "apps\mobile\assets"
Add-Type -AssemblyName System.Drawing

function Save-Icon($path, $size) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.Clear([System.Drawing.Color]::FromArgb(250, 250, 250))
  $fontSize = [math]::Floor($size * 0.45)
  $font = New-Object System.Drawing.Font("Arial", $fontSize, [System.Drawing.FontStyle]::Bold)
  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(10, 10, 10))
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $rect = New-Object System.Drawing.RectangleF 0, 0, $size, $size
  $g.DrawString("C", $font, $brush, $rect, $sf)
  $g.Dispose()
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  Write-Host "OK $path ($size x $size)"
}

New-Item -ItemType Directory -Force -Path $Assets | Out-Null
Save-Icon (Join-Path $Assets "icon.png") 1024
Save-Icon (Join-Path $Assets "adaptive-icon.png") 1024
Save-Icon (Join-Path $Assets "splash-icon.png") 512
Save-Icon (Join-Path $Assets "favicon.png") 192
