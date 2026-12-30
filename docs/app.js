const screen = document.getElementById("screen");
const form = document.getElementById("prompt-form");
const input = document.getElementById("cmd-input");

const INSTALL_CMD = "irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex";
const REPO_URL = "https://github.com/LarperSirski/BloodMC";

function backButton() {
  return `<div class="menu"><button class="menu-btn" data-go="home"><span class="key">[b]</span><span>Back to menu</span></button></div>`;
}

const VIEWS = {
  home: () => `
    <div class="section-title">Menu</div>
    <div class="menu">
      <button class="menu-btn" data-go="install"><span class="key">[1]</span><span>Install</span><span class="desc">one-command Windows setup</span></button>
      <button class="menu-btn" data-go="guide"><span class="key">[2]</span><span>Guide</span><span class="desc">controls &amp; quick start</span></button>
      <button class="menu-btn" data-go="features"><span class="key">[3]</span><span>Features</span><span class="desc">what's built in</span></button>
      <button class="menu-btn" data-go="changelog"><span class="key">[4]</span><span>Changelog</span><span class="desc">v0.1.0 release notes</span></button>
      <button class="menu-btn" data-go="screenshots"><span class="key">[5]</span><span>Screenshots</span><span class="desc">real terminal UI + 1.5 MB RAM</span></button>
      <button class="menu-btn" data-go="github"><span class="key">[6]</span><span>GitHub</span><span class="desc">source code &amp; releases</span></button>
    </div>
    <p class="muted">Tip: press keys 1–6, click an item, or type a command below.</p>
  `,

  install: () => `
    <div class="section-title">Install (Windows — One Command)</div>
    <p>Open PowerShell and run:</p>
    <div class="code-box">
      <button class="copy-btn" data-copy="${INSTALL_CMD}">Copy</button>
      <code>${INSTALL_CMD}</code>
    </div>
    <p class="muted">Downloads bloodmc.exe from the latest GitHub Release, adds it to your PATH, checks for Java 21, and launches BloodMC.</p>
    <div class="section-title">Build from Source</div>
    <div class="code-box"><code>git clone https://github.com/LarperSirski/BloodMC.git
cd BloodMC
blood build
.\\bloodmc.exe</code></div>
    ${backButton()}
  `,

  guide: () => `
    <div class="section-title">Controls Guide</div>
    <div class="kv"><span class="k">[1-9]</span> Select instance</div>
    <div class="kv"><span class="k">[p]</span> Play selected instance (fast cache check + launch timer)</div>
    <div class="kv"><span class="k">[n]</span> New instance (name &rarr; loader &rarr; version list)</div>
    <div class="kv"><span class="k">[k]</span> Install modpack from Modrinth (.mrpack)</div>
    <div class="kv"><span class="k">[m]</span> Mods (toggle ON/OFF, install from Modrinth, open folder)</div>
    <div class="kv"><span class="k">[c]</span> Skin (local .png or fetch by username, Classic/Slim)</div>
    <div class="kv"><span class="k">[a]</span> Accounts (offline or Microsoft device-code login)</div>
    <div class="kv"><span class="k">[s]</span> Settings (rename, RAM, Java path, repair files, delete)</div>
    <div class="kv"><span class="k">[q]</span> Quit</div>
    <div class="section-title">Microsoft Sign-In (Optional)</div>
    <p class="muted">Register your own free Azure/Entra public client app (personal accounts, allow public client flows), then run:</p>
    <div class="code-box"><code>$env:BLOODMC_MSA_CLIENT_ID = "&lt;your-client-id&gt;"
.\\bloodmc.exe accounts login</code></div>
    ${backButton()}
  `,

  features: () => `
    <div class="section-title">Features</div>
    <div class="kv"><span class="ok">[ok]</span> Pure native binary written in Blood — ~1.5 MB RAM, 0% CPU idle</div>
    <div class="kv"><span class="ok">[ok]</span> Auto-install for <strong>Fabric</strong> and <strong>Quilt</strong></div>
    <div class="kv"><span class="ok">[ok]</span> Built-in Modrinth mod &amp; .mrpack modpack installer (SHA-1 verified)</div>
    <div class="kv"><span class="ok">[ok]</span> Fast launches (skips re-hashing cached assets on Play)</div>
    <div class="kv"><span class="ok">[ok]</span> Launch timer (prep time in ms + total session time)</div>
    <div class="kv"><span class="ok">[ok]</span> MultiMC-compatible instance.cfg &amp; mmc-pack.json</div>
    <div class="kv"><span class="ok">[ok]</span> Local PNG &amp; username skin manager (Classic / Slim)</div>
    <div class="kv"><span class="ok">[ok]</span> Offline accounts + optional Microsoft OAuth device-code auth</div>
    <div class="kv"><span class="warn">[soon]</span> Forge &amp; NeoForge installer automation</div>
    ${backButton()}
  `,

  changelog: () => `
    <div class="section-title">Changelog — v0.1.0</div>
    <p class="ok">Initial public release</p>
    <div class="kv"><span class="k">+</span> Interactive crimson vertical terminal menu</div>
    <div class="kv"><span class="k">+</span> Auto-generated hidden instance IDs + rename &amp; delete</div>
    <div class="kv"><span class="k">+</span> Mojang manifest, client JAR, library &amp; asset downloader (SHA-1 verified)</div>
    <div class="kv"><span class="k">+</span> Fast cache check on Play + startup/session timer</div>
    <div class="kv"><span class="k">+</span> Fabric &amp; Quilt auto-install and launch</div>
    <div class="kv"><span class="k">+</span> Built-in Modrinth mods &amp; .mrpack modpack installer</div>
    <div class="kv"><span class="k">+</span> Skin manager (local PNG / username, Classic &amp; Slim)</div>
    <div class="kv"><span class="k">+</span> Offline &amp; Microsoft device-code account support</div>
    <div class="kv"><span class="k">+</span> One-command Windows installer (install.ps1)</div>
    ${backButton()}
  `,

  screenshots: () => `
    <div class="section-title">Screenshots</div>
    <figure class="shot">
      <img src="ram-usage.png" alt="BloodMC Task Manager 1.5 MB RAM" />
      <figcaption>Task Manager — 1.5 MB RAM, 0% CPU</figcaption>
    </figure>
    <figure class="shot">
      <img src="main-screen.png" alt="BloodMC main menu" />
      <figcaption>Main Screen</figcaption>
    </figure>
    <figure class="shot">
      <img src="mods.png" alt="BloodMC mods menu" />
      <figcaption>Mods &amp; Modrinth Installer</figcaption>
    </figure>
    <figure class="shot">
      <img src="skin.png" alt="BloodMC skin menu" />
      <figcaption>Skin Manager</figcaption>
    </figure>
    <figure class="shot">
      <img src="accounts.png" alt="BloodMC accounts menu" />
      <figcaption>Accounts</figcaption>
    </figure>
    ${backButton()}
  `,

  github: () => `
    <div class="section-title">GitHub</div>
    <div class="kv"><span class="k">Repository</span> <a class="link" href="${REPO_URL}" target="_blank" rel="noreferrer">${REPO_URL}</a></div>
    <div class="kv"><span class="k">Releases</span> <a class="link" href="${REPO_URL}/releases" target="_blank" rel="noreferrer">${REPO_URL}/releases</a></div>
    <div class="kv"><span class="k">Language</span> Blood (0.0.28)</div>
    ${backButton()}
  `,
};

function render(view) {
  const fn = VIEWS[view] || VIEWS.home;
  screen.innerHTML = fn();
  bindButtons();
}

function bindButtons() {
  screen.querySelectorAll("[data-go]").forEach((btn) => {
    btn.addEventListener("click", () => render(btn.dataset.go));
  });
  screen.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.textContent = "Copied!";
        setTimeout(() => (btn.textContent = "Copy"), 1500);
      } catch {
        btn.textContent = "Copy failed";
      }
    });
  });
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  const map = {
    "1": "install",
    install: "install",
    "2": "guide",
    guide: "guide",
    help: "guide",
    "3": "features",
    features: "features",
    "4": "changelog",
    changelog: "changelog",
    "5": "screenshots",
    screenshots: "screenshots",
    shots: "screenshots",
    "6": "github",
    github: "github",
    repo: "github",
    b: "home",
    back: "home",
    menu: "home",
    home: "home",
    clear: "home",
  };
  render(map[cmd] || "home");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  runCommand(input.value);
  input.value = "";
});

window.addEventListener("keydown", (e) => {
  if (document.activeElement === input && input.value.length > 0) return;
  if (["1", "2", "3", "4", "5", "6", "b", "B"].includes(e.key)) {
    e.preventDefault();
    runCommand(e.key);
  }
});

render("home");

const statusBar = document.getElementById("status-bar");
function tickStats(spike = false) {
  if (!statusBar) return;
  const ram = spike
    ? (1.7 + Math.random() * 0.4).toFixed(1)
    : (1.3 + Math.random() * 0.4).toFixed(1);
  const cpu = spike
    ? (0.3 + Math.random() * 0.5).toFixed(1)
    : (Math.random() < 0.65 ? "0.0" : (0.1 + Math.random() * 0.1).toFixed(1));
  statusBar.textContent = `bloodmc.exe — ${ram} MB RAM • ${cpu}% CPU`;
}
setInterval(() => tickStats(false), 2200);
screen.addEventListener("click", () => tickStats(true));

