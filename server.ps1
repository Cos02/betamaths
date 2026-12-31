# Mini server HTTP locale per aprire il Formulario di Matematica come vera PWA offline su Windows.
# Non richiede Python, Node.js o altri programmi esterni.

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$mimeTypes = @{
  ".html"        = "text/html; charset=utf-8"
  ".htm"         = "text/html; charset=utf-8"
  ".css"         = "text/css; charset=utf-8"
  ".js"          = "application/javascript; charset=utf-8"
  ".mjs"         = "application/javascript; charset=utf-8"
  ".json"        = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".svg"         = "image/svg+xml"
  ".png"         = "image/png"
  ".jpg"         = "image/jpeg"
  ".jpeg"        = "image/jpeg"
  ".ico"         = "image/x-icon"
  ".woff2"       = "font/woff2"
  ".woff"        = "font/woff"
  ".ttf"         = "font/ttf"
  ".txt"         = "text/plain; charset=utf-8"
}

$listener = $null
$url = $null

foreach ($port in 8765..8775) {
  $candidate = "http://localhost:$port/"
  $test = New-Object System.Net.HttpListener
  $test.Prefixes.Add($candidate)
  try {
    $test.Start()
    $listener = $test
    $url = $candidate
    break
  } catch {
    $test.Close()
  }
}

if (-not $listener) {
  Write-Host "Impossibile avviare il server locale (porte 8765-8775 occupate)." -ForegroundColor Red
  Write-Host "Puoi comunque aprire direttamente il file index.html con doppio clic." -ForegroundColor Yellow
  Read-Host "Premi Invio per chiudere"
  exit 1
}

Clear-Host
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "   FORMULARIO DI MATEMATICA - Server Locale Attivo   " -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Indirizzo aperto nel browser: $url" -ForegroundColor Green
Write-Host ""
Write-Host "Lascia aperta questa finestra mentre consulti il formulario." -ForegroundColor Gray
Write-Host "Per chiudere l'app, chiudi semplicemente questa finestra." -ForegroundColor Gray
Write-Host ""

Start-Process $url

$rootFull = [System.IO.Path]::GetFullPath($root)

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    try {
      $relPath = [System.Uri]::UnescapeDataString($request.Url.AbsolutePath)
      if ($relPath -eq "/" -or [string]::IsNullOrWhiteSpace($relPath)) {
        $relPath = "/index.html"
      }

      $safeRel = $relPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $safeRel))

      if (-not $fullPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase)) {
        $response.StatusCode = 403
        $bytes = [System.Text.Encoding]::UTF8.GetBytes("Accesso negato")
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } elseif (Test-Path -LiteralPath $fullPath -PathType Leaf) {
        $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
        $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($fullPath)

        $response.StatusCode = 200
        $response.ContentType = $contentType
        $response.ContentLength64 = $bytes.Length
        $response.Headers.Add("Cache-Control", "no-cache")
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $response.StatusCode = 404
        $bytes = [System.Text.Encoding]::UTF8.GetBytes("File non trovato: $relPath")
        $response.ContentType = "text/plain; charset=utf-8"
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      }
    } catch {
      try { $response.StatusCode = 500 } catch {}
    } finally {
      try { $response.OutputStream.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
