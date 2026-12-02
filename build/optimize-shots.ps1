# Downscale the captured screenshots into build/shots as JPEGs for the PPTX.
# The HTML/PDF render keeps the full-resolution PNG originals.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$srcDir = 'C:\Users\yashv\AppData\Local\Temp\opencode\deck-shots'
$outDir = Join-Path $PSScriptRoot 'shots'
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }

Get-ChildItem $srcDir -Filter *.png | ForEach-Object {
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  try {
    # Landscape captures get 1800px wide; tall device captures get 900px wide.
    $targetW = if ($img.Width -ge $img.Height) { [Math]::Min(1800, $img.Width) } else { [Math]::Min(900, $img.Width) }
    $targetH = [int][Math]::Round($img.Height * $targetW / $img.Width)

    $bmp = New-Object System.Drawing.Bitmap($targetW, $targetH)
    try {
      $g = [System.Drawing.Graphics]::FromImage($bmp)
      try {
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $g.DrawImage($img, 0, 0, $targetW, $targetH)
      } finally { $g.Dispose() }

      $out = Join-Path $outDir ($_.BaseName + '.jpg')
      $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
      $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
        [System.Drawing.Imaging.Encoder]::Quality, [long]82)
      $bmp.Save($out, $codec, $ep)
      $ep.Dispose()
    } finally { $bmp.Dispose() }
  } finally { $img.Dispose() }
}

$total = (Get-ChildItem $outDir -Filter *.jpg | Measure-Object Length -Sum).Sum
Write-Output ("optimized {0} screenshots to {1:N1} MB" -f (Get-ChildItem $outDir -Filter *.jpg).Count, ($total / 1MB))
