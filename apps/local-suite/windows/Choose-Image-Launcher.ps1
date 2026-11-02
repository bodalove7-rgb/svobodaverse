. (Join-Path $PSScriptRoot 'Common.ps1')
Add-Type -AssemblyName System.Windows.Forms
$dialog = New-Object System.Windows.Forms.OpenFileDialog
$dialog.Title = 'Choose the existing image generator launcher (no model files)'
$dialog.Filter = 'App launchers (*.cmd;*.bat;*.exe;*.lnk)|*.cmd;*.bat;*.exe;*.lnk'
$dialog.InitialDirectory = [Environment]::GetFolderPath('Desktop')
if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { Write-Host 'No image setting changed.'; exit 0 }
$root = Get-SuiteRoot
$configFile = Join-Path $root 'config\suite.json'
if (!(Test-Path -LiteralPath $configFile)) { throw 'Run INSTALL_SUITE.cmd first.' }
$config = Get-Content -LiteralPath $configFile -Raw | ConvertFrom-Json
$config.imageLauncher = $dialog.FileName
$config | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $configFile -Encoding UTF8
Set-Content -LiteralPath (Join-Path $root 'config\image-launcher-chosen.txt') -Value 'The existing trusted launcher was selected by Boda.' -Encoding UTF8
Write-Host 'Image generator launcher saved. START_LOCAL_SUITE.cmd will use it when port 1234 is not already running.'
