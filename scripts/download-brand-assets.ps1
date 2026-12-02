$ErrorActionPreference = 'Stop'
$assetDirectory = Join-Path (Split-Path -Parent $PSScriptRoot) 'public\media\brands'
New-Item -ItemType Directory -Force -Path $assetDirectory | Out-Null
$assets = @{
  'github.svg' = 'https://raw.githubusercontent.com/primer/octicons/main/icons/mark-github-16.svg'
  'github.LICENSE' = 'https://raw.githubusercontent.com/primer/octicons/main/LICENSE'
  'wireshark.svg' = 'https://www.kali.org/tools/wireshark/images/wireshark-logo.svg'
  'nmap.svg' = 'https://www.kali.org/tools/nmap/images/nmap-logo.svg'
  'tcpdump.svg' = 'https://www.kali.org/tools/tcpdump/images/tcpdump-logo.svg'
  'netcat.svg' = 'https://www.kali.org/tools/netcat/images/netcat-logo.svg'
  'john.svg' = 'https://www.kali.org/tools/john/images/john-logo.svg'
  'hydra.svg' = 'https://www.kali.org/tools/hydra/images/hydra-logo.svg'
  'sqlmap.svg' = 'https://www.kali.org/tools/sqlmap/images/sqlmap-logo.svg'
  'tor-browser.svg' = 'https://styleguide.torproject.org/static/images/tor-browser/stable/stable.svg'
}
foreach ($asset in $assets.GetEnumerator()) {
  $target = Join-Path $assetDirectory $asset.Key
  Invoke-WebRequest -UseBasicParsing -Uri $asset.Value -OutFile $target
  if ($asset.Key.EndsWith('.svg') -and (Get-Content -Raw -LiteralPath $target) -notmatch '<svg[\s>]') {
    throw "Invalid SVG response: $($asset.Key)"
  }
  Write-Host "Downloaded $($asset.Key)"
}
