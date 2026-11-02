param([string]$Open='all')
. (Join-Path $PSScriptRoot 'Common.ps1')
$root=Get-SuiteRoot
$installed=Join-Path $env:USERPROFILE 'Svobodaverse_Local_Suite'
if (![string]::Equals([IO.Path]::GetFullPath($root),[IO.Path]::GetFullPath($installed),[StringComparison]::OrdinalIgnoreCase)) {
  $launcher=Join-Path $installed 'windows\Start-Suite.ps1'
  if (Test-Path -LiteralPath $launcher) { & $launcher -Open $Open; return }
  throw 'Run INSTALL_SUITE.cmd first. No second ledger will be created in Downloads.'
}
$node=Get-SuiteNode
$health=Get-SuiteHealth
if (!$health) {
  Stop-VerifiedOldServers @(Get-TrustedOldRoots)
  Start-Sleep -Milliseconds 600
  if (@(Get-PortListeners).Count) { throw ('A different server is still on 4173: '+(Get-PortOwnerSummary)+'. Close that old server window, then run this launcher again. An unidentified process was not stopped.') }
  $powershell=Join-Path $PSHOME 'powershell.exe'
  $runner=Join-Path $root 'windows\Run-Suite-Server.ps1'
  $launchStarted=Get-Date
  $child=Start-Process -FilePath $powershell -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-NoExit','-File',('"'+$runner+'"')) -WorkingDirectory $root -PassThru
  for ($i=0;$i -lt 120;$i++) { Start-Sleep -Milliseconds 500; $health=Get-SuiteHealth; if ($health) { break }; if ($child.HasExited) { break }; $resultFile=Join-Path $root 'logs\startup-result.json'; if ((Test-Path -LiteralPath $resultFile) -and (Get-Item -LiteralPath $resultFile).LastWriteTime -ge $launchStarted) { try { $result=Get-Content -LiteralPath $resultFile -Raw | ConvertFrom-Json; if ($result.phase -eq 'failed') { break } } catch {} } }
  if (!$health) {
    $log=Join-Path $root 'logs\startup-latest.log'
    if (Test-Path -LiteralPath $log) { Write-Host 'Saved startup report:'; Get-Content -LiteralPath $log -Tail 16 | ForEach-Object { Write-Host $_ } }
    Write-Host (Get-PortOwnerSummary)
    throw 'The Suite is not ready. Its server window now stays open. Run SHOW_STARTUP_LOG.cmd and share that report if needed. No journal or private connection file was removed.'
  }
}
$configFile=Join-Path $root 'config\suite.json'
$config=$null
try { if (Test-Path -LiteralPath $configFile) { $config=Get-Content -LiteralPath $configFile -Raw | ConvertFrom-Json } } catch { Write-Host 'Optional settings need review; the local apps are still available.' }
if ($config -and $config.imageLauncher -and (Test-Path -LiteralPath $config.imageLauncher)) {
  try { Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:1234/' -TimeoutSec 2 | Out-Null } catch { if ([IO.Path]::GetExtension($config.imageLauncher) -ieq '.lnk') { Start-Process -FilePath $config.imageLauncher } else { Start-Process -FilePath $config.imageLauncher -WorkingDirectory (Split-Path -Parent $config.imageLauncher) } }
}
$urls=switch ($Open) { 'heartstone' { @('http://127.0.0.1:4173/#home') } 'first-breath' { @('http://127.0.0.1:4173/first-breath/') } 'svobodex' { @('http://127.0.0.1:4173/svobodex/') } 'globe' { @('http://127.0.0.1:4173/#globe') } default { @('http://127.0.0.1:4173/suite/','http://127.0.0.1:4173/#home','http://127.0.0.1:4173/first-breath/','http://127.0.0.1:4173/svobodex/') } }
foreach ($url in $urls) { Start-Process $url }
Write-Host ('Local Suite '+$health.version+' is ready. Keep its server window open.')
if ($health.startup.issues.Count) { Write-Host 'The Suite page lists optional startup notices. Local apps remain available.' }
