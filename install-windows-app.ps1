$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppName = -join @(
  [char]0xB0B4,
  [char]0xCC28,
  " ",
  [char]0xC720,
  [char]0xC9C0,
  [char]0xBCF4,
  [char]0xC218,
  " AI ",
  [char]0xB300,
  [char]0xC2DC,
  [char]0xBCF4,
  [char]0xB4DC
)
$LauncherPath = Join-Path $ProjectRoot "launch-app.cmd"
$IconPath = Join-Path $ProjectRoot "app-icon.ico"

$DesktopPath = [Environment]::GetFolderPath("Desktop")
$ProgramsPath = [Environment]::GetFolderPath("Programs")
$ShortcutTargets = @(
  (Join-Path $DesktopPath "$AppName.lnk"),
  (Join-Path $ProgramsPath "$AppName.lnk")
)

if (-not (Test-Path $LauncherPath)) {
  throw "launch-app.cmd 파일을 찾을 수 없습니다."
}

$Shell = New-Object -ComObject WScript.Shell

foreach ($ShortcutPath in $ShortcutTargets) {
  $Shortcut = $Shell.CreateShortcut($ShortcutPath)
  $Shortcut.TargetPath = $LauncherPath
  $Shortcut.WorkingDirectory = $ProjectRoot
  $Shortcut.Description = "Car maintenance AI dashboard desktop app"

  if (Test-Path $IconPath) {
    $Shortcut.IconLocation = "$IconPath,0"
  }

  $Shortcut.Save()
}

Write-Host ""
Write-Host "Installed: $AppName"
Write-Host "Desktop and Start Menu shortcuts were created."
Write-Host ""
