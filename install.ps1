# BloodMC one-command Windows installer
# Usage: irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex

$ErrorActionPreference = "Stop"

$InstallDir = Join-Path $env:LOCALAPPDATA "Programs\BloodMC"
$ExePath = Join-Path $InstallDir "bloodmc.exe"
$IconPath = Join-Path $InstallDir "bloodmc.ico"
$ReleaseUrl = "https://github.com/LarperSirski/BloodMC/releases/latest/download/bloodmc.exe"
$IconUrl = "https://raw.githubusercontent.com/LarperSirski/BloodMC/main/docs/logo.ico"

Write-Host "Installing BloodMC..." -ForegroundColor Red

New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null
Invoke-WebRequest -Uri $ReleaseUrl -OutFile $ExePath -UseBasicParsing
Invoke-WebRequest -Uri $IconUrl -OutFile $IconPath -UseBasicParsing

# Create Desktop shortcut with BloodMC icon
$Desktop = [Environment]::GetFolderPath("Desktop")
$Wsh = New-Object -ComObject WScript.Shell
$Shortcut = $Wsh.CreateShortcut((Join-Path $Desktop "BloodMC.lnk"))
$Shortcut.TargetPath = $ExePath
$Shortcut.WorkingDirectory = $InstallDir
$Shortcut.IconLocation = "$IconPath,0"
$Shortcut.Save()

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
