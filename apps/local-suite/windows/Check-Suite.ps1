. (Join-Path $PSScriptRoot 'Common.ps1')
$root=Get-SuiteRoot
$node=Get-SuiteNode
Write-Host (Get-PortOwnerSummary)
$health=Get-SuiteHealth
if ($health) { Write-Host ('Local Suite '+$health.version+' is responding.'); $health.startup | ConvertTo-Json -Depth 6 }
else { try { if (Test-OldHeartStonePage (Get-LocalText '/')) { Write-Host 'Port 4173 is answering as the OLD HeartStone server, not the Local Suite.' } else { Write-Host 'Another service is answering on 4173.' } } catch { Write-Host 'No app responded on 4173.' } }
$previousPreference=$ErrorActionPreference
$ErrorActionPreference='Continue'
& $node (Join-Path $root 'start-suite.cjs') --doctor
$ErrorActionPreference=$previousPreference
Write-Host 'This check did not change any journal or connection file.'
