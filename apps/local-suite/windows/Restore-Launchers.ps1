. (Join-Path $PSScriptRoot 'Common.ps1')
if (Get-SuiteHealth) { throw 'Close the suite server window before restoring old launchers. Export your suite records first; this does not copy new entries back to old JSON files.' }
Add-Type -AssemblyName System.Windows.Forms
$dialog=New-Object System.Windows.Forms.OpenFileDialog
$dialog.Title='Select launcher-redirects.json from your Local-Suite backup'
$dialog.Filter='Launcher backup record (launcher-redirects.json)|launcher-redirects.json'
$dialog.InitialDirectory=Join-Path $env:USERPROFILE 'Svobodaverse_Backups'
if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { exit 0 }
$base=[IO.Path]::GetFullPath((Split-Path -Parent $dialog.FileName))
$roots=@(Get-TrustedOldRoots)
$rows=Get-Content -LiteralPath $dialog.FileName -Raw | ConvertFrom-Json
foreach ($row in $rows) {
  $original=[IO.Path]::GetFullPath([string]$row.original)
  $backup=[IO.Path]::GetFullPath([string]$row.backup)
  $allowed=$false
  foreach ($root in $roots) { if ($original.StartsWith($root+'\',[StringComparison]::OrdinalIgnoreCase)) { $allowed=$true } }
  if (!$allowed -or !$backup.StartsWith($base+'\',[StringComparison]::OrdinalIgnoreCase) -or [IO.Path]::GetExtension($original) -ne '.cmd') { throw 'This backup record contains an unexpected path. No unverified file will be restored.' }
  if (!(Test-Path -LiteralPath $backup)) { throw 'A launcher backup is missing.' }
}
foreach ($row in $rows) { Copy-Item -LiteralPath $row.backup -Destination $row.original -Force }
$desktop=[Environment]::GetFolderPath('Desktop')
$oldShortcut=Join-Path $base 'HeartStone Atlas - Trusted Server.lnk'
if (Test-Path -LiteralPath $oldShortcut) { Copy-Item -LiteralPath $oldShortcut -Destination $desktop -Force }
Write-Host 'Original launchers restored. The new Suite folder and all of its records remain intact. New Suite entries were not copied back into the old ledger format.'
