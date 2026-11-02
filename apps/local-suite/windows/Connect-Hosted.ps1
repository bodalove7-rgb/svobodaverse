. (Join-Path $PSScriptRoot 'Common.ps1')
Add-Type -AssemblyName System.Windows.Forms
$dialog=New-Object System.Windows.Forms.OpenFileDialog
$dialog.Title='Select Svobodaverse_Laptop_Connection.json downloaded from your signed-in hosted HeartStone Connections'
$dialog.Filter='Svobodaverse private connection (*.json)|*.json'
$dialog.InitialDirectory=Join-Path $env:USERPROFILE 'Downloads'
if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { exit 0 }
$c=Get-Content -LiteralPath $dialog.FileName -Raw | ConvertFrom-Json
if ($c.schema -ne 'svobodaverse-laptop-connection/1' -or $c.site -ne 'https://svobodaverse-heartstone.bodalove7.chatgpt.site' -or $c.deviceId -notmatch '^[a-z0-9-]{36}$' -or $c.deviceToken -notmatch '^[0-9a-f]{64}$' -or !$c.sitesAccess) { throw 'The selected private connection was not recognized. Nothing was printed or replaced.' }
$root=Get-SuiteRoot
$configFile=Join-Path $root 'config\suite.json'
if (!(Test-Path -LiteralPath $configFile)) { throw 'Run INSTALL_SUITE.cmd first.' }
$config=Get-Content -LiteralPath $configFile -Raw | ConvertFrom-Json
$destination=Join-Path $root 'config\connection.json'
if (Test-Path -LiteralPath $destination) { Copy-Item -LiteralPath $destination -Destination ($destination+'.previous') -Force }
Copy-Item -LiteralPath $dialog.FileName -Destination $destination -Force
$config.connectionFile=$destination
$config | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $configFile -Encoding UTF8
Write-Host 'Private connection saved. Close the suite server window and launch START_LOCAL_SUITE.cmd again. No credential was printed.'
