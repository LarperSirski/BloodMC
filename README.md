# <img src="docs/logo.jpg" width="32" align="absmiddle" alt="BloodMC logo" /> BloodMC

[![BloodPkg](https://bloodpkg.org/badge/larpersirski/bloodmc.svg)](https://bloodpkg.org/pkg/larpersirski/bloodmc/)

Fastest and lightest Minecraft launcher possible — written in [Blood](https://github.com/anomalyco/blood).

**~1.5 MB RAM** • **0% CPU idle** • **Fabric & Quilt** • **Built-in Modrinth**

**[Try the live demo](https://larpersirski.github.io/BloodMC/)**

![BloodMC](docs/main-screen.png)

## Install (Windows)

```powershell
irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex
```

Or download `bloodmc.exe` from [Releases](https://github.com/LarperSirski/BloodMC/releases/latest).

## Build from source

Requires [Blood](https://github.com/anomalyco/blood/releases) (`0.0.28`), Git, and Java 21+.

```powershell
git clone https://github.com/LarperSirski/BloodMC.git
cd BloodMC
blood build
.\bloodmc.exe
```

## Safety & Verification

- **SHA-256 (`bloodmc.exe` v0.1.1):** `2cbd8b50117daa713beb343ac4a4d446d6712d02ae8a43ebf44676f8fc80adc8`
- **Built automatically via GitHub Actions** (`SHA256SUMS.txt` attached on every release)
- No telemetry, ads, or background services — or build it yourself from source above.

## Issues

Found a bug or want a feature? Open an issue on [GitHub Issues](https://github.com/LarperSirski/BloodMC/issues).

## Credits

Built by **LarperSirski + AI**.

## License

Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.

[MIT License](LICENSE)
