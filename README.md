# BloodMC

A fast, lightweight Minecraft launcher written in [Blood](https://github.com/anomalyco/blood).

No Electron. No browser engine. **1.5 MB RAM** in Task Manager.

![BloodMC using 1.5 MB RAM and 0% CPU](docs/ram-usage.png)

## Screenshots

### Main Screen
![Main Screen](docs/main-screen.png)

### Mods & Modrinth Installer
![Mods Menu](docs/mods.png)

### Skin Manager
![Skin Menu](docs/skin.png)

### Accounts
![Accounts Menu](docs/accounts.png)

## What it does

- **Interactive menu** — runs when you start `bloodmc.exe` with no arguments (clears between screens, simple vertical layout).
- **Instances** — create, switch, rename, delete, auto-generated folder IDs, MultiMC-compatible `instance.cfg` and `mmc-pack.json`.
- **Mod loaders** — auto-install for **Fabric** and **Quilt** (Forge and NeoForge selection saved, installer automation planned).
- **Modrinth built in** — search and install mods (`m` -> `i`) and `.mrpack` modpacks (`k`), SHA-1 verified.
- **Fast launches** — skips re-hashing cached assets on `Play`, full SHA-1 check on repair, plus a startup timer (`prep time` + `session`).
- **Accounts** — offline accounts out of the box, plus Microsoft OAuth 2.0 device-code login (bring your own Azure `client_id`).
- **Skins** — save a local `.png` or fetch one by Minecraft username with Classic / Slim selection.
- **Zero extra deps** — uses built-in `curl` (strict TLS) and `tar`.

## How to Install (Windows)

### One-command install (recommended)

Open PowerShell and run:

```powershell
irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex
```

This downloads `bloodmc.exe` from the latest GitHub Release, adds it to your `PATH`, checks for Java 21, and launches BloodMC.

### Build from source

1. Install **Git:** `winget install --id Git.Git -e --source winget`
2. Install **Java 21** (recommended for Minecraft 1.20.5+): `winget install EclipseAdoptium.Temurin.21.JDK`
3. Install **Blood (`0.0.28`):** https://github.com/anomalyco/blood/releases
4. Clone and build:

```powershell
git clone https://github.com/LarperSirski/BloodMC.git
cd BloodMC
blood build
.\bloodmc.exe
```

## Controls

| Key | Action |
|---|---|
| `1-9` | Select instance |
| `p` | Play selected instance |
| `n` | New instance (name -> loader -> version list) |
| `k` | Install modpack from Modrinth |
| `m` | Mods (toggle on/off, install from Modrinth, open folder) |
| `c` | Skin (local `.png` or fetch by username, Classic/Slim) |
| `a` | Accounts (offline or Microsoft device-code login) |
| `s` | Settings (rename, RAM, Java path, repair files, delete instance) |
| `q` | Quit |

Direct CLI commands also work: `bloodmc list`, `bloodmc new`, `bloodmc fetch`, `bloodmc play`, `bloodmc plan`, `bloodmc java`, and `bloodmc versions`.

## Microsoft Sign-In (optional)

BloodMC does not bundle another launcher's client ID. To use Microsoft login, register a free public client app in Microsoft Entra ID (personal accounts, allow public client flows) and run:

```powershell
$env:BLOODMC_MSA_CLIENT_ID = "<your-client-id>"
.\bloodmc.exe accounts login
```

## Checks

```powershell
blood check
blood test --all-reaching
blood build
```

## Notes

- Offline mode uses token `0` (for singleplayer / offline-mode servers).
- `accounts.json` is stored locally in plain JSON — do not commit or share it.
- BloodMC collects no telemetry or analytics.

## Disclaimer & License

**BloodMC is not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.**

No Minecraft game files, JARs, or assets are included in this repository or its releases. Built with [Blood](https://github.com/anomalyco/blood). Uses the public [Modrinth API](https://modrinth.com/), [Fabric](https://fabricmc.net/) / [Quilt](https://quiltmc.org/) Meta APIs, and [Minotar](https://minotar.net/).

Licensed under the [MIT License](LICENSE).
