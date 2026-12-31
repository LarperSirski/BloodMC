# BloodMC Companion (Fabric)

Lightweight client-side companion mod for **BloodMC** (Minecraft `1.21.4`, Fabric, Java `21`).

## Features
- **Unfocused FPS limiter:** automatically caps Minecraft to `15 FPS` when the window is minimized/unfocused, then restores your original FPS limit when you tab back in.
- **Minimal corner HUD:** shows `FPS` and `RAM used/max MB` with a BloodMC crimson accent bar (press **`F8`** to toggle; hides automatically when `F1` or `F3` is open).

## Build
Requires JDK 21 and Gradle:

```powershell
cd C:\BloodMCMain\companion-mod
gradle build
```

Copy the resulting JAR from `build/libs/` into your instance's `minecraft/mods/` folder.
