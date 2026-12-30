const screen = document.getElementById("screen");
const form = document.getElementById("prompt-form");
const input = document.getElementById("cmd-input");

const INSTALL_CMD = "irm https://raw.githubusercontent.com/LarperSirski/BloodMC/main/install.ps1 | iex";
const BUILD_CMD = "git clone https://github.com/LarperSirski/BloodMC.git\ncd BloodMC\nblood build\n.\\bloodmc.exe";
const RELEASE_ZIP = "https://github.com/LarperSirski/BloodMC/releases/latest/download/bloodmc.zip";
const REPO_URL = "https://github.com/LarperSirski/BloodMC";

const state = {
  view: "home",
  selected: 0,
  wizard: { name: "", loader: "Fabric" },
  instances: [
    { name: "My Survival", loader: "Vanilla", version: "1.21.4", minRam: 512, maxRam: 4096, java: "auto", mods: [] },
    {
      name: "Test 1",
      loader: "Fabric",
      version: "1.21.4",
      minRam: 512,
      maxRam: 3072,
      java: "auto",
      mods: [
        { name: "sodium-fabric-0.6.5.jar", on: true },
        { name: "lithium-fabric-0.14.3.jar", on: true },
        { name: "modmenu-13.0.1.jar", on: false },
      ],
    },
  ],
  accounts: [
    { name: "Steve", type: "Offline", active: true },
    { name: "Alex", type: "Offline", active: false },
  ],
  skin: { model: "classic", source: "default" },
  lastNote: "",
};

const DEMO_MODS = [
  "ferritecore-fabric-7.1.1.jar",
  "entityculling-fabric-1.7.2.jar",
  "immediatelyfast-1.3.4.jar",
  "iris-fabric-1.8.4.jar",
];

const DEMO_PACKS = [
  { name: "Fabulously Optimized", loader: "Fabric", version: "1.21.4", mods: ["sodium-fabric-0.6.5.jar", "lithium-fabric-0.14.3.jar", "ferritecore-fabric-7.1.1.jar"] },
  { name: "Simply Optimized", loader: "Fabric", version: "1.21.4", mods: ["sodium-fabric-0.6.5.jar", "entityculling-fabric-1.7.2.jar"] },
  { name: "Vanilla+", loader: "Quilt", version: "1.21.1", mods: ["modmenu-13.0.1.jar"] },
];

const VERSIONS = ["1.21.4", "1.21.3", "1.21.1", "1.20.4", "1.20.1", "1.19.4", "1.18.2", "1.16.5"];

function activeAccount() {
  return state.accounts.find((a) => a.active) || state.accounts[0] || { name: "Steve", type: "Offline" };
}

function currentInst() {
  if (state.instances.length === 0) return null;
  if (state.selected >= state.instances.length) state.selected = 0;
  return state.instances[state.selected];
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function codeBox(text) {
  const safe = esc(text);
  return `<div class="code-box"><button class="copy-btn" data-copy="${safe}">Copy</button><code>${safe}</code></div>`;
}

function noteHtml() {
  if (!state.lastNote) return "";
  const n = state.lastNote;
  state.lastNote = "";
  return `<p class="ok" style="margin: 0 0 10px;">${esc(n)}</p>`;
}

function backBtn(label = "Back") {
  return `<button class="menu-btn" data-cmd="b"><span class="key">[b]</span><span>${label}</span></button>`;
}

const VIEWS = {
  home: () => `
    <div class="section-title">Menu</div>
    <div class="menu">
      <button class="menu-btn" data-cmd="d"><span class="key">[1]</span><span>Try Live Demo</span><span class="desc">interactive 1:1 BloodMC terminal</span></button>
      <button class="menu-btn" data-cmd="i"><span class="key">[2]</span><span>Install</span><span class="desc">one-command Windows setup</span></button>
      <button class="menu-btn" data-cmd="r"><span class="key">[3]</span><span>Compare RAM</span><span class="desc">vs popular launchers</span></button>
      <button class="menu-btn" data-cmd="g"><span class="key">[4]</span><span>GitHub</span><span class="desc">source code &amp; releases</span></button>
      <button class="menu-btn" data-cmd="u"><span class="key">[5]</span><span>Issues</span><span class="desc">report bugs &amp; request features</span></button>
    </div>
    <p class="muted">Tip: press 1–5, click an option, or type a command below.</p>
  `,

  demo: () => {
    const acct = activeAccount();
    const list = state.instances.length
      ? state.instances
          .map((inst, i) => {
            const sel = i === state.selected;
            return `<button class="menu-btn" data-cmd="${i + 1}">
              <span class="key">${sel ? "&gt;" : " "} [${i + 1}]</span>
              <span style="color:${sel ? "#ff4a5c" : "#e6e6eb"};font-weight:${sel ? "700" : "400"}">${esc(inst.name)}</span>
              <span class="desc">(${esc(inst.loader)} • MC ${esc(inst.version)})</span>
            </button>`;
          })
          .join("")
      : `<p class="muted">No instances yet — press [n] to create one.</p>`;

    return `
      ${noteHtml()}
      <div class="kv"><span class="k">Account:</span> ${esc(acct.name)} (${esc(acct.type)})</div>
      <div class="section-title">Instances</div>
      <div class="menu">${list}</div>
      <div class="section-title">Menu</div>
      <div class="menu">
        <button class="menu-btn" data-cmd="p"><span class="key">[p]</span><span>Play</span><span class="desc">demo launch timer</span></button>
        <button class="menu-btn" data-cmd="n"><span class="key">[n]</span><span>New Instance</span><span class="desc">name &rarr; loader &rarr; version</span></button>
        <button class="menu-btn" data-cmd="k"><span class="key">[k]</span><span>Install Modpack (Modrinth)</span><span class="desc">demo packs</span></button>
        <button class="menu-btn" data-cmd="m"><span class="key">[m]</span><span>Mods</span><span class="desc">toggle ON/OFF &amp; install</span></button>
        <button class="menu-btn" data-cmd="c"><span class="key">[c]</span><span>Skin</span><span class="desc">classic / slim</span></button>
        <button class="menu-btn" data-cmd="a"><span class="key">[a]</span><span>Accounts</span><span class="desc">switch / add / delete</span></button>
        <button class="menu-btn" data-cmd="s"><span class="key">[s]</span><span>Settings</span><span class="desc">rename, RAM, delete</span></button>
        <button class="menu-btn" data-cmd="q"><span class="key">[q]</span><span>Exit Demo</span><span class="desc">back to website home</span></button>
      </div>
    `;
  },

  play: () => {
    const inst = currentInst();
    if (!inst) return `<p class="warn">Create an instance first ([n]).</p><div class="menu">${backBtn("Back to demo")}</div>`;
    const acct = activeAccount();
    return `
      <div class="section-title">Preparing ${esc(inst.name)} (MC ${esc(inst.version)})</div>
      <div class="kv"><span class="k">account</span> ${esc(acct.name)} (${esc(acct.type)})</div>
      <div class="kv"><span class="k">loader</span> ${esc(inst.loader)}</div>
      <div class="kv"><span class="k">mods</span> ${inst.mods.filter((m) => m.on).length} enabled</div>
      <div class="kv"><span class="k">memory</span> ${inst.minRam}–${inst.maxRam} MB</div>
      <div class="kv"><span class="k">prep time</span> <span class="ok">38 ms</span></div>
      <p class="warn" style="margin: 12px 0;">This is a web demo — to actually launch Minecraft, install BloodMC on Windows.</p>
      <div class="menu">
        <button class="menu-btn" data-cmd="i"><span class="key">[i]</span><span>Install BloodMC</span><span class="desc">one-command Windows setup</span></button>
        ${backBtn("Back to demo")}
      </div>
    `;
  },

  new_name: () => `
    <div class="section-title">New Instance • Step 1 of 3: Name</div>
    <p class="muted">Type a name in <code>bloodmc&gt;</code> and press Enter (blank = cancel).</p>
    <div class="menu">${backBtn("Cancel")}</div>
  `,

  new_loader: () => `
    <div class="section-title">New Instance • Step 2 of 3: Mod Loader (${esc(state.wizard.name)})</div>
    <div class="menu">
      <button class="menu-btn" data-cmd="1"><span class="key">[1]</span><span>Vanilla</span></button>
      <button class="menu-btn" data-cmd="2"><span class="key">[2]</span><span>Fabric</span></button>
      <button class="menu-btn" data-cmd="3"><span class="key">[3]</span><span>Quilt</span></button>
      <button class="menu-btn" data-cmd="4"><span class="key">[4]</span><span>Forge</span></button>
      <button class="menu-btn" data-cmd="5"><span class="key">[5]</span><span>NeoForge</span></button>
      ${backBtn("Cancel")}
    </div>
  `,

  new_version: () => `
    <div class="section-title">New Instance • Step 3 of 3: Version (${esc(state.wizard.loader)})</div>
    <div class="menu">
      ${VERSIONS.map((v, i) => `<button class="menu-btn" data-cmd="${i + 1}"><span class="key">[${i + 1}]</span><span>${v}</span></button>`).join("")}
      ${backBtn("Cancel")}
    </div>
  `,

  modpacks: () => `
    <div class="section-title">Install Modpack (Modrinth Demo)</div>
    <div class="menu">
      ${DEMO_PACKS.map((p, i) => `<button class="menu-btn" data-cmd="${i + 1}"><span class="key">[${i + 1}]</span><span>${esc(p.name)}</span><span class="desc">(${esc(p.loader)} • MC ${esc(p.version)})</span></button>`).join("")}
      ${backBtn("Back")}
    </div>
  `,

  mods: () => {
    const inst = currentInst();
    if (!inst) return `<p class="warn">Create an instance first ([n]).</p>${backBtn()}`;
    const list = inst.mods.length
      ? inst.mods
          .map(
            (m, i) =>
              `<button class="menu-btn" data-cmd="${i + 1}"><span class="key">[${i + 1}]</span><span class="${m.on ? "ok" : "muted"}">[${m.on ? "ON " : "OFF"}]</span><span>${esc(m.name)}</span></button>`
          )
          .join("")
      : `<p class="muted">No mods installed yet.</p>`;
    return `
      ${noteHtml()}
      <div class="section-title">Mods • ${esc(inst.name)}</div>
      <div class="menu">${list}</div>
      <div class="menu">
        <button class="menu-btn" data-cmd="i"><span class="key">[i]</span><span>Install random Modrinth mod (demo)</span></button>
        ${backBtn("Back")}
      </div>
    `;
  },

  skin: () => `
    ${noteHtml()}
    <div class="section-title">Skin • ${esc(activeAccount().name)}</div>
    <div class="kv"><span class="k">Current:</span> ${esc(state.skin.model)} (${esc(state.skin.source)})</div>
    <div class="menu" style="margin-top:10px;">
      <button class="menu-btn" data-cmd="1"><span class="key">[1]</span><span>Set model: Classic (wide arms)</span></button>
      <button class="menu-btn" data-cmd="2"><span class="key">[2]</span><span>Set model: Slim (thin arms)</span></button>
      ${backBtn("Back")}
    </div>
  `,

  accounts: () => `
    ${noteHtml()}
    <div class="section-title">Accounts</div>
    <div class="menu">
      ${state.accounts
        .map(
          (a, i) =>
            `<button class="menu-btn" data-cmd="${i + 1}"><span class="key">${a.active ? "*" : " "} [${i + 1}]</span><span>${esc(a.name)}</span><span class="desc">(${esc(a.type)})</span></button>`
        )
        .join("")}
    </div>
    <p class="muted">Click/type a number to switch, or type a new name to add a demo offline account.</p>
    <div class="menu">${backBtn("Back")}</div>
  `,

  settings: () => {
    const inst = currentInst();
    if (!inst) return `<p class="warn">Create an instance first ([n]).</p>${backBtn()}`;
    return `
      ${noteHtml()}
      <div class="section-title">Settings • ${esc(inst.name)}</div>
      <div class="kv"><span class="k">RAM:</span> ${inst.minRam} – ${inst.maxRam} MB</div>
      <div class="kv"><span class="k">Java:</span> ${esc(inst.java)}</div>
      <div class="menu" style="margin-top:10px;">
        <button class="menu-btn" data-cmd="r"><span class="key">[r]</span><span>Cycle RAM preset (2GB / 3GB / 4GB)</span></button>
        <button class="menu-btn" data-cmd="d"><span class="key">[d]</span><span>Delete this instance</span></button>
        ${backBtn("Back")}
      </div>
    `;
  },

  install: () => `
    <div class="section-title">Install (Windows — One Command)</div>
    <p>Open PowerShell and run:</p>
    ${codeBox(INSTALL_CMD)}
    <a class="dl-btn" href="${RELEASE_ZIP}" target="_blank" rel="noreferrer">Download bloodmc.zip</a>
    <p class="muted">Downloads bloodmc.zip from the latest GitHub Release, extracts it, adds it to your PATH, checks for Java 21, and launches BloodMC.</p>
    <div class="section-title">Build from Source</div>
    ${codeBox(BUILD_CMD)}
    <div class="menu">${backBtn("Back")}</div>
  `,

  compare: () => `
    <div class="section-title">Idle Launcher RAM Comparison</div>
    <p class="muted">Approximate idle RAM before Minecraft itself starts (lower is better):</p>
    <div class="chart">
      <div class="bar-row"><span class="bar-label self">BloodMC</span><div class="bar-track"><div class="bar-fill self" style="width: 1%"></div></div><span class="bar-val self">~1.5 MB</span></div>
      <div class="bar-row"><span class="bar-label">Prism Launcher</span><div class="bar-track"><div class="bar-fill" style="width: 47%"></div></div><span class="bar-val">~80–200 MB</span></div>
      <div class="bar-row"><span class="bar-label">Badlion Client</span><div class="bar-track"><div class="bar-fill" style="width: 58%"></div></div><span class="bar-val">~100–250 MB</span></div>
      <div class="bar-row"><span class="bar-label">Lunar Client</span><div class="bar-track"><div class="bar-fill" style="width: 67%"></div></div><span class="bar-val">~150–250 MB</span></div>
      <div class="bar-row"><span class="bar-label">Modrinth App</span><div class="bar-track"><div class="bar-fill" style="width: 85%"></div></div><span class="bar-val">~200–300+ MB</span></div>
    </div>
    <p class="muted">BloodMC measured directly in Windows Task Manager. Other launchers vary by OS, version, and background cache.</p>
    <div class="menu">${backBtn("Back")}</div>
  `,

  issues: () => `
    <div class="section-title">Issues &amp; Feedback</div>
    <div class="kv"><span class="k">Browse</span> <a class="link" href="${REPO_URL}/issues" target="_blank" rel="noreferrer">${REPO_URL}/issues</a></div>
    <div class="kv"><span class="k">New issue</span> <a class="link" href="${REPO_URL}/issues/new" target="_blank" rel="noreferrer">${REPO_URL}/issues/new</a></div>
    <p class="muted">Report bugs, share crash output, or suggest features directly on GitHub.</p>
    <div class="menu">${backBtn("Back")}</div>
  `,

  github: () => `
    <div class="section-title">GitHub</div>
    <div class="kv"><span class="k">Repository</span> <a class="link" href="${REPO_URL}" target="_blank" rel="noreferrer">${REPO_URL}</a></div>
    <div class="kv"><span class="k">Releases</span> <a class="link" href="${REPO_URL}/releases" target="_blank" rel="noreferrer">${REPO_URL}/releases</a></div>
    <div class="kv"><span class="k">Language</span> Blood (0.0.28)</div>
    <div class="kv"><span class="k">Credits</span> LarperSirski + AI</div>
    <div class="menu">${backBtn("Back")}</div>
  `,
};

function render() {
  screen.innerHTML = (VIEWS[state.view] || VIEWS.home)();
  screen.querySelectorAll("[data-cmd]").forEach((btn) => {
    btn.addEventListener("click", () => handleCommand(btn.dataset.cmd));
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

function handleCommand(raw) {
  const txt = raw.trim();
  const cmd = txt.toLowerCase();

  if (state.view === "new_name") {
    if (!txt || cmd === "b") {
      state.view = "demo";
    } else {
      state.wizard.name = txt;
      state.view = "new_loader";
    }
    return render();
  }

  if (state.view === "new_loader") {
    const loaders = { "1": "Vanilla", "2": "Fabric", "3": "Quilt", "4": "Forge", "5": "NeoForge" };
    if (cmd === "b") state.view = "demo";
    else if (loaders[cmd]) {
      state.wizard.loader = loaders[cmd];
      state.view = "new_version";
    }
    return render();
  }

  if (state.view === "new_version") {
    if (cmd === "b") {
      state.view = "demo";
    } else {
      const idx = parseInt(cmd, 10);
      const ver = idx >= 1 && idx <= VERSIONS.length ? VERSIONS[idx - 1] : txt;
      state.instances.push({ name: state.wizard.name, loader: state.wizard.loader, version: ver, minRam: 512, maxRam: 4096, java: "auto", mods: [] });
      state.selected = state.instances.length - 1;
      state.lastNote = `Created '${state.wizard.name}' (${state.wizard.loader} • MC ${ver})`;
      state.view = "demo";
    }
    return render();
  }

  if (state.view === "modpacks") {
    const idx = parseInt(cmd, 10);
    if (cmd === "b") state.view = "demo";
    else if (idx >= 1 && idx <= DEMO_PACKS.length) {
      const p = DEMO_PACKS[idx - 1];
      state.instances.push({ name: p.name, loader: p.loader, version: p.version, minRam: 1024, maxRam: 4096, java: "auto", mods: p.mods.map((n) => ({ name: n, on: true })) });
      state.selected = state.instances.length - 1;
      state.lastNote = `Installed '${p.name}' (${p.mods.length} mods)`;
      state.view = "demo";
    }
    return render();
  }

  if (state.view === "mods") {
    const inst = currentInst();
    const idx = parseInt(cmd, 10);
    if (cmd === "b") state.view = "demo";
    else if (cmd === "i" && inst) {
      const next = DEMO_MODS[inst.mods.length % DEMO_MODS.length];
      inst.mods.push({ name: next, on: true });
      state.lastNote = `Installed ${next}`;
    } else if (inst && idx >= 1 && idx <= inst.mods.length) {
      inst.mods[idx - 1].on = !inst.mods[idx - 1].on;
    }
    return render();
  }

  if (state.view === "skin") {
    if (cmd === "b") state.view = "demo";
    else if (cmd === "1") { state.skin = { model: "classic", source: "demo" }; state.lastNote = "Saved classic skin"; }
    else if (cmd === "2") { state.skin = { model: "slim", source: "demo" }; state.lastNote = "Saved slim skin"; }
    return render();
  }

  if (state.view === "accounts") {
    const idx = parseInt(cmd, 10);
    if (cmd === "b") state.view = "demo";
    else if (idx >= 1 && idx <= state.accounts.length) {
      state.accounts.forEach((a, i) => (a.active = i === idx - 1));
      state.lastNote = `Active account: ${state.accounts[idx - 1].name}`;
    } else if (txt) {
      state.accounts.forEach((a) => (a.active = false));
      state.accounts.push({ name: txt, type: "Offline", active: true });
      state.lastNote = `Added '${txt}'`;
    }
    return render();
  }

  if (state.view === "settings") {
    const inst = currentInst();
    if (cmd === "b") state.view = "demo";
    else if (cmd === "r" && inst) {
      inst.maxRam = inst.maxRam === 2048 ? 3072 : inst.maxRam === 3072 ? 4096 : 2048;
      state.lastNote = `Max RAM set to ${inst.maxRam} MB`;
    } else if (cmd === "d" && inst) {
      const removed = inst.name;
      state.instances.splice(state.selected, 1);
      state.selected = 0;
      state.lastNote = `Deleted '${removed}'`;
      state.view = "demo";
    }
    return render();
  }

  if (state.view === "install" || state.view === "compare" || state.view === "github" || state.view === "issues") {
    if (cmd === "b" || cmd === "q" || cmd === "home") state.view = "home";
    else if (cmd === "d" || cmd === "demo") state.view = "demo";
    return render();
  }

  if (state.view === "play") {
    if (cmd === "i" || cmd === "install") state.view = "install";
    else if (cmd === "b" || cmd === "q") state.view = "demo";
    return render();
  }

  // Demo & home navigation
  if (state.view === "home") {
    const homeRoutes = {
      "1": "demo", d: "demo", demo: "demo",
      "2": "install", i: "install", install: "install",
      "3": "compare", r: "compare", compare: "compare", ram: "compare",
      "4": "github", g: "github", github: "github",
      "5": "issues", u: "issues", issues: "issues", issue: "issues",
    };
    state.view = homeRoutes[cmd] || "home";
    return render();
  }

  const num = parseInt(cmd, 10);
  if (state.view === "demo" && num >= 1 && num <= state.instances.length) {
    state.selected = num - 1;
    return render();
  }
  const routes = {
    p: "play", play: "play",
    n: "new_name", new: "new_name",
    k: "modpacks", modpack: "modpacks",
    m: "mods", mods: "mods",
    c: "skin", skin: "skin",
    a: "accounts", accounts: "accounts",
    s: "settings", settings: "settings",
    i: "install", install: "install",
    r: "compare", compare: "compare", ram: "compare",
    g: "github", github: "github",
    d: "demo", demo: "demo",
    q: "home", quit: "home", exit: "home",
    b: state.view === "demo" ? "home" : "demo",
    home: "home", clear: "home",
  };
  state.view = routes[cmd] || "demo";
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  handleCommand(input.value);
  input.value = "";
});

render();

const statusBar = document.getElementById("status-bar");
function tickStats(spike = false) {
  if (!statusBar) return;
  const ram = spike ? (1.7 + Math.random() * 0.4).toFixed(1) : (1.3 + Math.random() * 0.4).toFixed(1);
  const cpu = spike ? (0.3 + Math.random() * 0.5).toFixed(1) : Math.random() < 0.65 ? "0.0" : (0.1 + Math.random() * 0.1).toFixed(1);
  statusBar.textContent = `bloodmc.exe — ${ram} MB RAM • ${cpu}% CPU`;
}
setInterval(() => tickStats(false), 2200);
screen.addEventListener("click", () => tickStats(true));
