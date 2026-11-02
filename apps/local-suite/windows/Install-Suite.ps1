. (Join-Path $PSScriptRoot 'Common.ps1')
$source = Get-SuiteRoot
$node = Get-SuiteNode
$target = Join-Path $env:USERPROFILE 'Svobodaverse_Local_Suite'
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backup = Join-Path $env:USERPROFILE ('Svobodaverse_Backups\Local-Suite-' + $stamp)
$roots = @(Get-TrustedOldRoots)
$manifest = Get-Content -LiteralPath (Join-Path $source 'release-manifest.json') -Raw | ConvertFrom-Json
foreach ($item in $manifest.files) {
  $file = Join-Path $source ($item.path.Replace('/', '\'))
  if (!(Test-Path -LiteralPath $file)) { throw ('Package file is missing: ' + $item.path + '. Extract the whole zip before installing.') }
  if ((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLowerInvariant() -ne $item.sha256) { throw ('Package check failed: ' + $item.path + '. Extract a fresh copy of the zip.') }
}
# Never stop an unidentified process or every Node process on the computer.
Stop-VerifiedOldServers $roots
if (Get-SuiteHealth) { throw 'The current suite is running. Close its server window before installing an update. No files have been replaced.' }
New-Item -ItemType Directory -Path $backup -Force | Out-Null
if ((Test-Path -LiteralPath $target) -and ([IO.Path]::GetFullPath($target) -ne [IO.Path]::GetFullPath($source))) {
  $oldBackup = Join-Path $backup 'previous-suite'
  New-Item -ItemType Directory -Path $oldBackup -Force | Out-Null
  Get-ChildItem -LiteralPath $target -Force | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $oldBackup -Recurse -Force }
}
New-Item -ItemType Directory -Path $target -Force | Out-Null
if ([IO.Path]::GetFullPath($target) -ne [IO.Path]::GetFullPath($source)) {
  Get-ChildItem -LiteralPath $source -Force | Where-Object { $_.Name -notin @('data','config','logs','backups') } | ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force }
}
$configDir = Join-Path $target 'config'
New-Item -ItemType Directory -Path $configDir -Force | Out-Null
$configFile = Join-Path $configDir 'suite.json'
if (!(Test-Path -LiteralPath $configFile)) {
  $envFiles = @()
  $envCopyDir = Join-Path $configDir 'local-environment'
  New-Item -ItemType Directory -Path $envCopyDir -Force | Out-Null
  foreach ($root in $roots) { foreach ($name in @('.env.local','.env')) { $file = Join-Path $root $name; if (Test-Path -LiteralPath $file) { $copy = Join-Path $envCopyDir ((Split-Path -Leaf $root) + $name); Copy-Item -LiteralPath $file -Destination $copy -Force; $envFiles += $copy } } }
  $imageCandidates = @(Get-ChildItem -LiteralPath ([Environment]::GetFolderPath('Desktop')) -Filter '*.lnk' -ErrorAction SilentlyContinue | Where-Object { $_.BaseName -match '^Stable[ -]?Diffusion|^CyberRealistic' })
  $imageLauncher = if ($imageCandidates.Count -eq 1) { $imageCandidates[0].FullName } else { '' }
  [ordered]@{ version='0.25.0'; legacyLedgerDirectory=(Join-Path $env:USERPROFILE 'Svobodaverse_Shared'); connectionFile=(Join-Path $env:USERPROFILE 'Svobodaverse_Shared\linked-connector\connection.json'); envFiles=@($envFiles); imageLauncher=$imageLauncher; ollamaModel=''; originalAppRoots=@($roots) } | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $configFile -Encoding UTF8
}
# Snapshot legacy ledgers before any import; originals are never overwritten.
$shared = Join-Path $env:USERPROFILE 'Svobodaverse_Shared'
foreach ($name in @('journey_ledger.json','guide_transcript_archive.json','journey-ledger.cjs')) {
  $file = Join-Path $shared $name
  if (Test-Path -LiteralPath $file) { $dest = Join-Path $backup 'legacy-ledger'; New-Item -ItemType Directory -Path $dest -Force | Out-Null; Copy-Item -LiteralPath $file -Destination $dest -Force }
}
$redirects = @()
foreach ($root in $roots) {
  $isFirst = (Split-Path -Leaf $root) -eq 'FirstBreathMVP'
  $names = if ($isFirst) { @('OPEN_FIRST_BREATH_LOCALHOST.cmd','RUN_FIRST_BREATH_DEV.cmd','RUN_FIRST_BREATH_PREVIEW.cmd') } else { @('OPEN_TRUSTED_HEARTSTONE_ATLAS.cmd','OPEN_TRUSTED_HEARTSTONE_GLOBE.cmd','OPEN_UNIFIED_FIELD_ATLAS.cmd','START_ATLAS_LOCAL_SERVER.cmd') }
  foreach ($name in $names) {
    $file = Join-Path $root $name
    if (!(Test-Path -LiteralPath $file)) { continue }
    $saved = Join-Path $backup ((Split-Path -Leaf $root) + '\' + $name)
    New-Item -ItemType Directory -Path (Split-Path -Parent $saved) -Force | Out-Null
    Copy-Item -LiteralPath $file -Destination $saved -Force
    $route = if ($isFirst) { 'first-breath' } elseif ($name -match 'GLOBE') { 'globe' } else { 'heartstone' }
    $wrapper = '@echo off' + "`n" + 'call "' + (Join-Path $target 'START_LOCAL_SUITE.cmd') + '" ' + $route + "`n"
    [IO.File]::WriteAllText($file,$wrapper,[Text.UTF8Encoding]::new($false))
    $redirects += [ordered]@{ original=$file; backup=$saved }
  }
}
$redirects | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $backup 'launcher-redirects.json') -Encoding UTF8
$desktop = [Environment]::GetFolderPath('Desktop')
$shell = New-Object -ComObject WScript.Shell
foreach ($entry in @(@('Svobodaverse - LOCAL SUITE','START_LOCAL_SUITE.cmd',''),@('Svobodaverse - BROWSER EDITIONS','OPEN_BROWSER_SUITE.cmd',''),@('HeartStone Atlas - Trusted Server','START_LOCAL_SUITE.cmd','heartstone'))) {
  $shortcutPath = Join-Path $desktop ($entry[0]+'.lnk')
  if (Test-Path -LiteralPath $shortcutPath) { Copy-Item -LiteralPath $shortcutPath -Destination $backup -Force }
  $shortcut = $shell.CreateShortcut($shortcutPath); $shortcut.TargetPath = Join-Path $target $entry[1]; $shortcut.Arguments=$entry[2]; $shortcut.WorkingDirectory=$target; $shortcut.Save()
}
Set-Content -LiteralPath (Join-Path $target 'INSTALLATION.txt') -Encoding UTF8 -Value @("Svobodaverse Local Suite 0.25.0",("Installed: "+$stamp),("Backup: "+$backup),"Current apps: web\index.html, web\first-breath, web\svobodex", "Daily launcher: START_LOCAL_SUITE.cmd", "Hosted launcher: OPEN_BROWSER_SUITE.cmd", "Old launchers listed in backup\launcher-redirects.json redirect here. Original app sources and ledgers are preserved.")
Write-Host "`nSuite installed: $target"
Write-Host "Backup: $backup"
Write-Host 'Opening the current local suite. Use the migration card once to copy browser-only First Breath entries.'
& (Join-Path $target 'windows\Start-Suite.ps1')
