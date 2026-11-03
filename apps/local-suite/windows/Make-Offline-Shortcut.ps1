# One-time helper. Does not disable Defender and does not change port 4173.
# If Windows blocks this file because it was downloaded, use START_OFFLINE.txt
# and Unblock START_LOCAL_SUITE.cmd from Properties. That step needs no internet.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $root 'START_LOCAL_SUITE.cmd'
if (!(Test-Path -LiteralPath $launcher)) {
  throw 'Run this from the installed suite folder that already contains START_LOCAL_SUITE.cmd.'
}
Get-ChildItem -LiteralPath $root -File | Where-Object { $_.Extension -in '.cmd', '.ps1' } | Unblock-File
Get-ChildItem -LiteralPath $PSScriptRoot -File -Filter *.ps1 | Unblock-File
$desktop = [Environment]::GetFolderPath('Desktop')
$shortcutPath = Join-Path $desktop 'HeartStone local.lnk'
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $launcher
$shortcut.WorkingDirectory = $root
$shortcut.Description = 'Start local HeartStone at http://127.0.0.1:4173. No internet required after Unblock.'
$shortcut.Save()
Write-Host 'Unblocked the suite launchers in this folder.'
Write-Host ('Desktop shortcut ready: ' + $shortcutPath)
Write-Host 'Next time, double-click HeartStone local. Keep the server window open.'
Write-Host 'Study page: http://127.0.0.1:4173/#home'
