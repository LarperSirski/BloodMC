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

### 1. Install requirements
- **Git:** `winget install --id Git.Git -e --source winget`
- **Java 21** (recommended for Minecraft 1.20.5+): `winget install EclipseAdoptium.Temurin.21.JDK`
- **Blood compiler (`0.0.28`):** download from https://github.com/anomalyco/blood/releases and add it to your `PATH`.

### 2. Download & build BloodMC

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
