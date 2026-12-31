# BloodMC one-command Windows installer
# Usage: irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex

$ErrorActionPreference = "Stop"

$InstallDir = Join-Path $env:LOCALAPPDATA "Programs\BloodMC"
$ExePath = Join-Path $InstallDir "bloodmc.exe"
$TempExe = "$ExePath.new"
$IconPath = Join-Path $InstallDir "bloodmc.ico"
$ReleaseUrl = "https://github.com/LarperSirski/BloodMC/releases/latest/download/bloodmc.exe"
$IconUrl = "https://raw.githubusercontent.com/LarperSirski/BloodMC/main/docs/logo.ico"

Write-Host "Installing BloodMC..." -ForegroundColor Red

New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null

# Download to a temp file first so a running BloodMC never causes a broken download
try {
    Invoke-WebRequest -Uri $ReleaseUrl -OutFile $TempExe -UseBasicParsing
} catch {
    Write-Host ""
    Write-Host "Could not download BloodMC." -ForegroundColor Yellow
    Write-Host "Please check your internet connection and try again." -ForegroundColor Gray
    Write-Host "Manual download: https://github.com/LarperSirski/BloodMC/releases/latest" -ForegroundColor Gray
    exit 1
}

# Safely replace bloodmc.exe (waits cleanly if another BloodMC window is still open)
$replaced = $false
while (-not $replaced) {
    try {
        if (Test-Path $ExePath) {
            Remove-Item $ExePath -Force -ErrorAction Stop
        }
        Move-Item $TempExe $ExePath -Force -ErrorAction Stop
        $replaced = $true
    } catch {
        Write-Host ""
        Write-Host "BloodMC is currently open in another window." -ForegroundColor Yellow
        Write-Host "Close all BloodMC windows, then press Enter to finish updating (or Ctrl+C to cancel)." -ForegroundColor Gray
        Read-Host | Out-Null
    }
}

try {
    Invoke-WebRequest -Uri $IconUrl -OutFile $IconPath -UseBasicParsing
    $Desktop = [Environment]::GetFolderPath("Desktop")
    $Wsh = New-Object -ComObject WScript.Shell
    $Shortcut = $Wsh.CreateShortcut((Join-Path $Desktop "BloodMC.lnk"))
    $Shortcut.TargetPath = $ExePath
    $Shortcut.WorkingDirectory = $InstallDir
    $Shortcut.IconLocation = "$IconPath,0"
    $Shortcut.Save()
} catch {
    # Icon/shortcut is optional — don't fail installation over it
}

# Add to user PATH if missing
$UserPath = [Environment]::GetEnvironmentVariable("Path", "User")
if (-not ($UserPath -split ";" | Where-Object { $_ -eq $InstallDir })) {
    [Environment]::SetEnvironmentVariable("Path", "$UserPath;$InstallDir", "User")
    $env:Path = "$env:Path;$InstallDir"
}

# Check for Java
if (-not (Get-Command java -ErrorAction SilentlyContinue)) {
    Write-Host "Java not found." -ForegroundColor Yellow
    $ans = Read-Host "Install Java 21 (Eclipse Temurin) via winget? (y/n)"
    if ($ans -eq "y" -or $ans -eq "Y") {
        winget install --id EclipseAdoptium.Temurin.21.JDK -e --source winget
    }
}

Write-Host "BloodMC installed to $ExePath" -ForegroundColor Green
Write-Host "Run 'bloodmc' anytime from PowerShell!"
& $ExePath
