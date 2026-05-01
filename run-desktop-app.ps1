$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$NpmPath = "C:\Program Files\nodejs\npm.cmd"

if (-not (Test-Path $NpmPath)) {
  $NpmPath = "npm"
}

$env:Path = "C:\Program Files\nodejs;$env:Path"
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue

Start-Process `
  -FilePath $NpmPath `
  -ArgumentList @("start") `
  -WorkingDirectory $ProjectRoot
