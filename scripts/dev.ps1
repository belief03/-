param(
  [switch]$Build,
  [switch]$Start
)

$ErrorActionPreference = "Stop"

$project = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$runtimeRoot = Join-Path $env:LOCALAPPDATA "nagaragawa-music-fes"
$candidates = @(
  (Join-Path $runtimeRoot "run"),
  (Join-Path $runtimeRoot "dev")
)
$local = $candidates | Where-Object { Test-Path (Join-Path $_ "node_modules\next\package.json") } | Select-Object -First 1
if (-not $local) { $local = Join-Path $runtimeRoot "dev" }

New-Item -ItemType Directory -Force -Path $local | Out-Null

function Sync-Project {
  $srcLink = Join-Path $local "src"
  if (Test-Path -LiteralPath $srcLink) {
    $item = Get-Item -LiteralPath $srcLink -Force
    if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) {
      cmd /c "rmdir `"$srcLink`"" | Out-Null
    }
  }

  $null = robocopy (Join-Path $project "src") (Join-Path $local "src") /E /XO /FFT /NFL /NDL /NJH /NJS /nc /ns
  if ($LASTEXITCODE -ge 8) { throw "ソースのコピーに失敗しました" }

  foreach ($file in @(
      "package.json", "tsconfig.json", "next.config.ts", "eslint.config.mjs",
      ".npmrc", ".gitignore", "next-env.d.ts"
    )) {
    $from = Join-Path $project $file
    $to = Join-Path $local $file
    if (-not (Test-Path -LiteralPath $from)) { continue }
    if (Test-Path -LiteralPath $to) {
      $same = (Get-FileHash -LiteralPath $from).Hash -eq (Get-FileHash -LiteralPath $to).Hash
      if ($same) { continue }
    }
    Copy-Item -LiteralPath $from -Destination $to -Force
  }
}

Sync-Project

$nextPkg = Join-Path $local "node_modules\next\package.json"
if (-not (Test-Path -LiteralPath $nextPkg)) {
  Write-Host "依存関係を手元のディスクにインストールします..."
  Push-Location $local
  npm install
  if ($LASTEXITCODE -ne 0) { throw "npm install に失敗しました" }
  Pop-Location
}

$nextBin = Join-Path $local "node_modules\next\dist\bin\next"

if ($Build) {
  Push-Location $local
  & node $nextBin build
  $code = $LASTEXITCODE
  Pop-Location
  exit $code
}

if ($Start) {
  Push-Location $local
  & node $nextBin start
  $code = $LASTEXITCODE
  Pop-Location
  exit $code
}

$proc = Start-Process -FilePath "node" -ArgumentList @($nextBin, "dev") -WorkingDirectory $local -PassThru -NoNewWindow
try {
  while (-not $proc.HasExited) {
    Sync-Project
    Start-Sleep -Seconds 2
  }
} finally {
  if (-not $proc.HasExited) {
    Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
  }
}
exit $proc.ExitCode
