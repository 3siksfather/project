$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$Port = 5173
$HostUrl = "http://127.0.0.1:$Port/index.html"

function Test-PortInUse {
  param([int] $PortNumber)
  $connection = Get-NetTCPConnection -LocalPort $PortNumber -State Listen -ErrorAction SilentlyContinue
  return $null -ne $connection
}

if (-not (Test-PortInUse -PortNumber $Port)) {
  Start-Process `
    -FilePath "py" `
    -ArgumentList @("-3", "-m", "http.server", "$Port", "--bind", "127.0.0.1", "--directory", "$ProjectRoot") `
    -WorkingDirectory $ProjectRoot `
    -WindowStyle Hidden

  Start-Sleep -Seconds 1
}

$EdgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$ChromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$BrowserPath = if (Test-Path $EdgePath) { $EdgePath } elseif (Test-Path $ChromePath) { $ChromePath } else { $null }

if ($null -eq $BrowserPath) {
  Start-Process $HostUrl
  exit
}

$ProfilePath = Join-Path $ProjectRoot ".app-profile"
Start-Process `
  -FilePath $BrowserPath `
  -ArgumentList @("--app=$HostUrl", "--window-size=430,860", "--user-data-dir=$ProfilePath") `
  -WorkingDirectory $ProjectRoot
