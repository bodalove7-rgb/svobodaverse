. (Join-Path $PSScriptRoot 'Common.ps1')
$root=Get-SuiteRoot
$node=Get-SuiteNode
Set-Location -LiteralPath $root
$env:SUITE_PORT='4173'
$env:SUITE_DATA_DIR=Join-Path $root 'data'
$env:SUITE_MIGRATION_PORT='5173'
Write-Host 'Svobodaverse Local Suite - server window'
Write-Host 'Keep this window open. If startup fails, its message and log stay available.'
Write-Host ('Log: '+(Join-Path $root 'logs\startup-latest.log'))
# Benign native warnings must not terminate Windows PowerShell 5.1.
$previousPreference=$ErrorActionPreference
$ErrorActionPreference='Continue'
& $node (Join-Path $root 'start-suite.cjs')
$nodeExit=$LASTEXITCODE
$ErrorActionPreference=$previousPreference
if ($nodeExit -ne 0) { Write-Host ('Server stopped with exit code '+$nodeExit+'. Open SHOW_STARTUP_LOG.cmd for the saved startup report.') -ForegroundColor Yellow }
