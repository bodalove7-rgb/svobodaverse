$ErrorActionPreference = 'Stop'
function Get-SuiteNode {
  $candidates = @((Join-Path $env:ProgramFiles 'nodejs\node.exe'), (Join-Path $env:LOCALAPPDATA 'Programs\nodejs\node.exe'), (Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe'))
  $command = Get-Command node.exe -ErrorAction SilentlyContinue
  if ($command) { $candidates += $command.Source }
  foreach ($candidate in ($candidates | Select-Object -Unique)) {
    if (!(Test-Path -LiteralPath $candidate)) { continue }
    $version = & $candidate --version
    if ($LASTEXITCODE -eq 0 -and $version -match '^v(\d+)\.' -and [int]$Matches[1] -ge 24) { return $candidate }
  }
  throw 'Node 24 or newer is required. Your existing Node 24.16 is supported. This repair does not download Node.'
}
function Get-SuiteRoot { return (Split-Path -Parent $PSScriptRoot) }
function Get-LocalText([string]$Path='/',[int]$Timeout=1500) {
  $request = [Net.HttpWebRequest]::Create('http://127.0.0.1:4173'+$Path)
  $request.Proxy = $null
  $request.Timeout = $Timeout
  $request.ReadWriteTimeout = $Timeout
  $request.AllowAutoRedirect = $false
  $response = $null; $reader = $null
  try { $response=$request.GetResponse(); $reader=New-Object IO.StreamReader($response.GetResponseStream()); return $reader.ReadToEnd() }
  finally { if ($reader) { $reader.Dispose() }; if ($response) { $response.Dispose() } }
}
function Get-SuiteHealth {
  try { $result=(Get-LocalText '/api/suite/health') | ConvertFrom-Json; if ($result.suite -eq 'svobodaverse-local-suite') { return $result }; return $null } catch { return $null }
}
function Get-TrustedOldRoots {
  $docs=[Environment]::GetFolderPath('MyDocuments')
  $bases=@((Join-Path $env:USERPROFILE 'Documents\Svobodaverse_Git'),(Join-Path $docs 'Svobodaverse_Git')) | Select-Object -Unique
  $roots=@()
  foreach ($base in $bases) { foreach ($name in @('HeartStoneAtlas','HeartStoneAtlas-Classroom-Foundation-v0.1','FirstBreathMVP')) { $candidate=Join-Path $base $name; if ((Test-Path -LiteralPath (Join-Path $candidate 'server.js')) -and (Test-Path -LiteralPath (Join-Path $candidate 'package.json'))) { $roots += $candidate } } }
  return @($roots | Select-Object -Unique)
}
function Test-OldHeartStonePage([string]$Html) {
  return ($Html -match '<title>\s*Svobodaverse\s*</title>' -and $Html.Contains('id="home-hub"') -and $Html.Contains('id="first-breath-daily-practice"') -and !$Html.Contains('/suite/suite-client.js'))
}
function Get-PortListeners { return @(Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue) }
function Get-PortOwnerSummary {
  $owners=@(Get-PortListeners | Select-Object -ExpandProperty OwningProcess -Unique)
  if (!$owners.Count) { return 'Port 4173 has no listener.' }
  $result=@()
  foreach ($id in $owners) { $p=Get-CimInstance Win32_Process -Filter ('ProcessId='+$id) -ErrorAction SilentlyContinue; $result += ('PID '+$id+' / '+$p.Name) }
  return ($result -join '; ')
}
function Stop-VerifiedOldServers($Roots) {
  $oldPage=$false
  try { $oldPage=Test-OldHeartStonePage (Get-LocalText '/') } catch {}
  $listeners=@(Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -in @(4173,5173,4181) })
  foreach ($owner in ($listeners | Group-Object OwningProcess)) {
    $proc=Get-CimInstance Win32_Process -Filter ('ProcessId='+$owner.Name) -ErrorAction SilentlyContinue
    if (!$proc -or $proc.Name -ine 'node.exe') { continue }
    $command=[string]$proc.CommandLine
    $parent=Get-CimInstance Win32_Process -Filter ('ProcessId='+$proc.ParentProcessId) -ErrorAction SilentlyContinue
    $commands=$command; if ($parent) { $commands += ' '+[string]$parent.CommandLine }
    $known=$false; $knownParent=$false
    foreach ($root in $Roots) { if ($commands.IndexOf($root,[StringComparison]::OrdinalIgnoreCase) -ge 0) { $known=$true }; if ($parent -and ([string]$parent.CommandLine).IndexOf($root,[StringComparison]::OrdinalIgnoreCase) -ge 0) { $knownParent=$true } }
    $connector=Join-Path $env:USERPROFILE 'Svobodaverse_Shared\linked-connector\laptop-connector.cjs'
    if ($command.IndexOf($connector,[StringComparison]::OrdinalIgnoreCase) -ge 0) { $known=$true }
    $owns4173=@($owner.Group | Where-Object { $_.LocalPort -eq 4173 }).Count -gt 0
    $relativeOldServer=$command -match '(?i)(?:^|[\\/"\s])server\.js(?:["\s]|$)'
    if ($owns4173 -and $oldPage -and $relativeOldServer) {
      $known=$true
      if ($parent -and $parent.Name -ieq 'node.exe' -and ([string]$parent.CommandLine) -match '(?i)--watch' -and ([string]$parent.CommandLine) -match '(?i)(?:^|[\\/"\s])server\.js(?:["\s]|$)') { $knownParent=$true }
    }
    if (!$known) { continue }
    # Stop only a positively identified app watcher, never a generic terminal.
    if ($parent -and $knownParent -and $parent.Name -ieq 'node.exe' -and ([string]$parent.CommandLine) -match '(?i)--watch|vite|npm-cli') { Stop-Process -Id $parent.ProcessId -ErrorAction SilentlyContinue; Write-Host ('Stopped the identified old app watcher (PID '+$parent.ProcessId+').') }
    Stop-Process -Id $proc.ProcessId -ErrorAction SilentlyContinue
    Write-Host ('Stopped the identified old app server (PID '+$proc.ProcessId+').')
  }
}
