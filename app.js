const STORAGE_KEY = "rrctype_data_v1";

const THEMES = [
  { id: "default", name: "Default", cost: 0 },
  { id: "sunset", name: "Sunset", cost: 60 },
  { id: "neon", name: "Neon", cost: 90 },
  { id: "rainbow", name: "Rainbow", cost: 150 },
  { id: "disco-party", name: "Disco Party", cost: 170 },
  { id: "crimson-moon", name: "Crimson Moon", cost: 180 },
  { id: "midnight-racer", name: "Midnight Racer", cost: 100 },
  { id: "mint-drift", name: "Mint Drift", cost: 95 },
  { id: "gold-rush", name: "Gold Rush", cost: 120 },
  { id: "candy-burst", name: "Candy Burst", cost: 110 },
  { id: "aurora", name: "Aurora", cost: 130 },
  { id: "storm", name: "Storm", cost: 105 },
  { id: "ice-blue", name: "Ice Blue", cost: 90 },
  { id: "volcano", name: "Volcano", cost: 140 },
  { id: "forest-night", name: "Forest Night", cost: 115 },
  { id: "royal-violet", name: "Royal Violet", cost: 125 },
  { id: "retro-wave", name: "Retro Wave", cost: 145 },
  { id: "pixel-lime", name: "Pixel Lime", cost: 85 },
  { id: "steel", name: "Steel", cost: 75 },
  { id: "blush", name: "Blush", cost: 80 },
  { id: "deep-ocean", name: "Deep Ocean", cost: 135 },
  { id: "desert-sand", name: "Desert Sand", cost: 88 },
  { id: "obsidian", name: "Obsidian", cost: 99 },
  { id: "solar-flare", name: "Solar Flare", cost: 155 },
  { id: "custom-gradient", name: "Custom Gradient", cost: 200 },
];

const THEME_STYLE_MAP = {
  default: { bg: "#0f172a", card: "#1e293b", text: "#e2e8f0", muted: "#94a3b8", accent: "#3b82f6", accentText: "#ffffff" },
  sunset: { bg: "#291334", card: "#3a1d46", text: "#ffe3f3", muted: "#f5bddf", accent: "#ff6b6b", accentText: "#fffaf0" },
  neon: { bg: "#020617", card: "#0f172a", text: "#d1fae5", muted: "#99f6e4", accent: "#14b8a6", accentText: "#052e2b" },
  rainbow: {
    bg: "linear-gradient(120deg, #ff6b6b, #feca57, #48dbfb, #1dd1a1, #5f27cd)",
    card: "rgba(0, 0, 0, 0.42)",
    text: "#ffffff",
    muted: "#f3f4f6",
    accent: "#f59e0b",
    accentText: "#1f2937",
  },
  "disco-party": {
    bg: "linear-gradient(120deg, #ff00c8, #ffdd00, #00f0ff)",
    card: "rgba(16, 0, 24, 0.6)",
    text: "#ffffff",
    muted: "#f5d0fe",
    accent: "#22d3ee",
    accentText: "#082f49",
  },
  "crimson-moon": { bg: "#18060d", card: "#2b0c19", text: "#ffe4e6", muted: "#fda4af", accent: "#dc2626", accentText: "#fff1f2" },
  "midnight-racer": { bg: "#0b1020", card: "#1a2540", text: "#dbeafe", muted: "#93c5fd", accent: "#2563eb", accentText: "#eff6ff" },
  "mint-drift": { bg: "#032f2d", card: "#065f5b", text: "#ddfdf8", muted: "#99f6e4", accent: "#14b8a6", accentText: "#022c22" },
  "gold-rush": { bg: "#1f1402", card: "#3f2a06", text: "#fef3c7", muted: "#fcd34d", accent: "#f59e0b", accentText: "#1c1917" },
  "candy-burst": { bg: "#3b0a38", card: "#5b1560", text: "#ffe4f2", muted: "#f9a8d4", accent: "#ec4899", accentText: "#fff1f2" },
  aurora: {
    bg: "linear-gradient(140deg, #052e3b, #164e63, #0f766e)",
    card: "rgba(3, 22, 28, 0.58)",
    text: "#e0f2fe",
    muted: "#a5f3fc",
    accent: "#22d3ee",
    accentText: "#083344",
  },
  storm: { bg: "#111827", card: "#1f2937", text: "#e5e7eb", muted: "#9ca3af", accent: "#60a5fa", accentText: "#0f172a" },
  "ice-blue": { bg: "#082f49", card: "#0c4a6e", text: "#e0f2fe", muted: "#7dd3fc", accent: "#38bdf8", accentText: "#082f49" },
  volcano: {
    bg: "linear-gradient(140deg, #2f0902, #7c2d12, #dc2626)",
    card: "rgba(52, 12, 6, 0.66)",
    text: "#fff7ed",
    muted: "#fdba74",
    accent: "#f97316",
    accentText: "#1c1917",
  },
  "forest-night": { bg: "#052e16", card: "#14532d", text: "#dcfce7", muted: "#86efac", accent: "#22c55e", accentText: "#052e16" },
  "royal-violet": { bg: "#1e1b4b", card: "#312e81", text: "#ede9fe", muted: "#c4b5fd", accent: "#8b5cf6", accentText: "#f5f3ff" },
  "retro-wave": {
    bg: "linear-gradient(130deg, #2d0a51, #8b5cf6, #ec4899)",
    card: "rgba(33, 8, 56, 0.6)",
    text: "#fdf4ff",
    muted: "#f5d0fe",
    accent: "#f472b6",
    accentText: "#3b0764",
  },
  "pixel-lime": { bg: "#0b1a02", card: "#1f3d07", text: "#ecfccb", muted: "#bef264", accent: "#84cc16", accentText: "#1a2e05" },
  steel: { bg: "#0f172a", card: "#334155", text: "#f1f5f9", muted: "#cbd5e1", accent: "#94a3b8", accentText: "#0f172a" },
  blush: { bg: "#4c0519", card: "#831843", text: "#ffe4e6", muted: "#fda4af", accent: "#fb7185", accentText: "#500724" },
  "deep-ocean": {
    bg: "linear-gradient(140deg, #001219, #003049, #005f73)",
    card: "rgba(0, 32, 46, 0.58)",
    text: "#e0fbfc",
    muted: "#94d2bd",
    accent: "#0ea5e9",
    accentText: "#082f49",
  },
  "desert-sand": { bg: "#422006", card: "#78350f", text: "#ffedd5", muted: "#fdba74", accent: "#f59e0b", accentText: "#1c1917" },
  obsidian: { bg: "#09090b", card: "#18181b", text: "#f4f4f5", muted: "#a1a1aa", accent: "#71717a", accentText: "#fafafa" },
  "solar-flare": {
    bg: "linear-gradient(135deg, #451a03, #ea580c, #facc15)",
    card: "rgba(64, 21, 3, 0.6)",
    text: "#fffbeb",
    muted: "#fde68a",
    accent: "#f59e0b",
    accentText: "#1c1917",
  },
};

const SENTENCES = [
  "The fastest typist controls the track and leaves rivals behind.",
  "Racing words at full speed demands focus timing and confidence.",
  "Coins reward every victory and unlock stylish custom themes.",
  "Practice every day to increase your typing power and accuracy.",
  "The final stretch decides winners when pressure gets intense.",
];

const BOT_TIERS = [
  { minWpm: 20, maxWpm: 30 },
  { minWpm: 25, maxWpm: 35 },
  { minWpm: 30, maxWpm: 40 },
  { minWpm: 35, maxWpm: 45 },
  { minWpm: 40, maxWpm: 50 },
];

const el = {
  authView: document.getElementById("authView"),
  gameView: document.getElementById("gameView"),
  mainMenuView: document.getElementById("mainMenuView"),
  raceView: document.getElementById("raceView"),
  shopView: document.getElementById("shopView"),
  profileView: document.getElementById("profileView"),
  userBar: document.getElementById("userBar"),
  welcomeText: document.getElementById("welcomeText"),
  coinText: document.getElementById("coinText"),
  logoutBtn: document.getElementById("logoutBtn"),
  goRaceBtn: document.getElementById("goRaceBtn"),
  goShopBtn: document.getElementById("goShopBtn"),
  goProfileBtn: document.getElementById("goProfileBtn"),
  backFromRaceBtn: document.getElementById("backFromRaceBtn"),
  backFromShopBtn: document.getElementById("backFromShopBtn"),
  backFromProfileBtn: document.getElementById("backFromProfileBtn"),
  showLoginBtn: document.getElementById("showLoginBtn"),
  showSignupBtn: document.getElementById("showSignupBtn"),
  loginForm: document.getElementById("loginForm"),
  signupForm: document.getElementById("signupForm"),
  authMessage: document.getElementById("authMessage"),
  startRaceBtn: document.getElementById("startRaceBtn"),
  botSelect: document.getElementById("botSelect"),
  countdownText: document.getElementById("countdownText"),
  racePanel: document.getElementById("racePanel"),
  promptText: document.getElementById("promptText"),
  typingInput: document.getElementById("typingInput"),
  playerProgress: document.getElementById("playerProgress"),
  botProgress: document.getElementById("botProgress"),
  playerBar: document.getElementById("playerBar"),
  botBar: document.getElementById("botBar"),
  raceResult: document.getElementById("raceResult"),
  shopList: document.getElementById("shopList"),
  statRaces: document.getElementById("statRaces"),
  statWins: document.getElementById("statWins"),
  statBestWpm: document.getElementById("statBestWpm"),
  statTheme: document.getElementById("statTheme"),
  gradColor1: document.getElementById("gradColor1"),
  gradColor2: document.getElementById("gradColor2"),
  gradAngle: document.getElementById("gradAngle"),
  saveGradientBtn: document.getElementById("saveGradientBtn"),
  gradientMessage: document.getElementById("gradientMessage"),
};

let state = loadData();
let currentUser = null;
let raceState = null;

function showGameSection(section) {
  el.mainMenuView.classList.add("hidden");
  el.raceView.classList.add("hidden");
  el.shopView.classList.add("hidden");
  el.profileView.classList.add("hidden");

  if (section === "race") {
    el.raceView.classList.remove("hidden");
    return;
  }
  if (section === "shop") {
    el.shopView.classList.remove("hidden");
    return;
  }
  if (section === "profile") {
    el.profileView.classList.remove("hidden");
    return;
  }
  el.mainMenuView.classList.remove("hidden");
}

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { users: {}, session: null };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      users: parsed.users || {},
      session: parsed.session || null,
    };
  } catch {
    return { users: {}, session: null };
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function hashPassword(text) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }
  return String(hash);
}

function getUser(username) {
  return state.users[username] || null;
}

function setMessage(message, isError = false) {
  el.authMessage.textContent = message;
  el.authMessage.style.color = isError ? "#f87171" : "";
}

function setGradientMessage(message, isError = false) {
  el.gradientMessage.textContent = message;
  el.gradientMessage.style.color = isError ? "#f87171" : "";
}

function getThemeMeta(themeId) {
  return THEMES.find((theme) => theme.id === themeId) || THEMES[0];
}

function getDefaultCustomGradient() {
  return { color1: "#3b82f6", color2: "#9333ea", angle: 135 };
}

function normalizeUserData(user) {
  if (!user.stats) user.stats = { races: 0, wins: 0, bestWpm: 0 };
  if (!Array.isArray(user.ownedThemes)) user.ownedThemes = ["default"];
  if (!user.ownedThemes.includes("default")) user.ownedThemes.push("default");
  if (!user.theme) user.theme = "default";
  if (!user.customGradient) user.customGradient = getDefaultCustomGradient();
  if (typeof user.coins !== "number") user.coins = 50;
}

function migrateUsers() {
  Object.values(state.users).forEach((user) => normalizeUserData(user));
  saveData();
}

function setCssVars(themeStyle) {
  const root = document.documentElement;
  root.style.setProperty("--bg", themeStyle.bg);
  root.style.setProperty("--card", themeStyle.card);
  root.style.setProperty("--text", themeStyle.text);
  root.style.setProperty("--muted", themeStyle.muted);
  root.style.setProperty("--accent", themeStyle.accent);
  root.style.setProperty("--accent-text", themeStyle.accentText);
}

function getCustomThemeStyle(user) {
  const g = user?.customGradient || getDefaultCustomGradient();
  return {
    bg: `linear-gradient(${g.angle}deg, ${g.color1}, ${g.color2})`,
    card: "rgba(0, 0, 0, 0.46)",
    text: "#ffffff",
    muted: "#e5e7eb",
    accent: "#f8fafc",
    accentText: "#111827",
  };
}

function getThemeStyle(themeId, user) {
  if (themeId === "custom-gradient") {
    return getCustomThemeStyle(user);
  }
  return THEME_STYLE_MAP[themeId] || THEME_STYLE_MAP.default;
}

function applyTheme(themeId, user) {
  document.body.setAttribute("data-theme", themeId);
  setCssVars(getThemeStyle(themeId, user));
}

function updateUserInfo() {
  if (!currentUser) return;
  const user = getUser(currentUser);
  if (!user) return;
  el.welcomeText.textContent = `Hi, ${user.username}`;
  el.coinText.textContent = `Coins: ${user.coins}`;
  el.statRaces.textContent = String(user.stats.races);
  el.statWins.textContent = String(user.stats.wins);
  el.statBestWpm.textContent = String(user.stats.bestWpm);
  el.statTheme.textContent = getThemeMeta(user.theme).name;
  el.gradColor1.value = user.customGradient.color1;
  el.gradColor2.value = user.customGradient.color2;
  el.gradAngle.value = String(user.customGradient.angle);
}

function renderShop() {
  if (!currentUser) return;
  const user = getUser(currentUser);
  el.shopList.innerHTML = "";

  THEMES.forEach((theme) => {
    const owned = user.ownedThemes.includes(theme.id);
    const equipped = user.theme === theme.id;

    const row = document.createElement("div");
    row.className = "shop-item";

    const label = document.createElement("div");
    label.textContent = theme.cost === 0 ? `${theme.name} - free` : `${theme.name} - ${theme.cost} coins`;
    row.appendChild(label);

    const button = document.createElement("button");
    button.className = "btn btn-small";
    if (equipped) {
      button.textContent = "Equipped";
      button.disabled = true;
    } else if (owned) {
      button.textContent = "Equip";
      button.addEventListener("click", () => {
        user.theme = theme.id;
        saveData();
        applyTheme(user.theme, user);
        updateUserInfo();
        renderShop();
      });
    } else {
      button.textContent = `Buy (${theme.cost})`;
      button.classList.add("secondary");
      button.disabled = user.coins < theme.cost;
      button.addEventListener("click", () => {
        if (user.coins < theme.cost) return;
        user.coins -= theme.cost;
        user.ownedThemes.push(theme.id);
        user.theme = theme.id;
        saveData();
        applyTheme(user.theme, user);
        updateUserInfo();
        renderShop();
      });
    }
    row.appendChild(button);
    el.shopList.appendChild(row);
  });
}

function showGame() {
  el.authView.classList.add("hidden");
  el.gameView.classList.remove("hidden");
  el.userBar.classList.remove("hidden");
  const user = getUser(currentUser);
  applyTheme(user.theme, user);
  updateUserInfo();
  renderShop();
  showGameSection("menu");
}

function showAuth() {
  el.authView.classList.remove("hidden");
  el.gameView.classList.add("hidden");
  el.userBar.classList.add("hidden");
  applyTheme("default");
}

function login(username, password) {
  const user = getUser(username);
  if (!user) {
    setMessage("Account not found.", true);
    return;
  }
  if (user.passwordHash !== hashPassword(password)) {
    setMessage("Wrong password.", true);
    return;
  }
  normalizeUserData(user);
  currentUser = user.username;
  state.session = currentUser;
  saveData();
  setMessage("");
  showGame();
}

function signup(username, password) {
  if (getUser(username)) {
    setMessage("Username already taken.", true);
    return;
  }
  const clean = username.trim();
  if (!/^[a-zA-Z0-9_]{3,16}$/.test(clean)) {
    setMessage("Use 3-16 letters, numbers, or underscore.", true);
    return;
  }
  state.users[clean] = {
    username: clean,
    passwordHash: hashPassword(password),
    coins: 50,
    theme: "default",
    ownedThemes: ["default"],
    customGradient: getDefaultCustomGradient(),
    stats: {
      races: 0,
      wins: 0,
      bestWpm: 0,
    },
  };
  saveData();
  login(clean, password);
}

function resetRaceUi() {
  el.typingInput.value = "";
  el.playerProgress.textContent = "0%";
  el.botProgress.textContent = "0%";
  el.playerBar.style.width = "0%";
  el.botBar.style.width = "0%";
  el.raceResult.textContent = "";
}

function randomSentence() {
  const idx = Math.floor(Math.random() * SENTENCES.length);
  return SENTENCES[idx];
}

function startRace() {
  resetRaceUi();
  const prompt = randomSentence();
  raceState = {
    started: false,
    prompt,
    startTimeMs: 0,
    finished: false,
    playerPct: 0,
    botPct: 0,
    botTimer: null,
    lastInput: "",
    botTier: Math.max(0, Math.min(4, Number(el.botSelect.value) || 0)),
  };

  el.promptText.textContent = prompt;
  el.racePanel.classList.remove("hidden");
  el.typingInput.disabled = true;
  el.startRaceBtn.disabled = true;

  let tick = 3;
  el.countdownText.textContent = `Race starts in ${tick}...`;
  const countdown = setInterval(() => {
    tick -= 1;
    if (tick > 0) {
      el.countdownText.textContent = `Race starts in ${tick}...`;
      return;
    }
    clearInterval(countdown);
    el.countdownText.textContent = "GO!";
    beginRace();
  }, 1000);
}

function beginRace() {
  if (!raceState) return;
  raceState.started = true;
  raceState.startTimeMs = Date.now();
  el.typingInput.disabled = false;
  el.typingInput.focus();
  startBot();
}

function getProgress(typed, target) {
  let correctChars = 0;
  const max = Math.min(typed.length, target.length);
  for (let i = 0; i < max; i += 1) {
    if (typed[i] === target[i]) {
      correctChars += 1;
    } else {
      break;
    }
  }
  return (correctChars / target.length) * 100;
}

function startBot() {
  if (!raceState) return;
  const tier = BOT_TIERS[raceState.botTier] || BOT_TIERS[0];
  const botWpm = tier.minWpm + Math.random() * (tier.maxWpm - tier.minWpm);
  const tickMs = 120;
  const charsPerSecond = (botWpm * 5) / 60;
  const charsPerTick = charsPerSecond * (tickMs / 1000);
  const pctPerTick = (charsPerTick / raceState.prompt.length) * 100;
  raceState.botTimer = setInterval(() => {
    if (!raceState || raceState.finished) return;
    raceState.botPct = Math.min(100, raceState.botPct + pctPerTick);
    el.botProgress.textContent = `${Math.floor(raceState.botPct)}%`;
    el.botBar.style.width = `${raceState.botPct}%`;
    if (raceState.botPct >= 100) {
      finishRace(false);
    }
  }, tickMs);
}

function finishRace(playerWon) {
  if (!raceState || raceState.finished) return;
  raceState.finished = true;
  if (raceState.botTimer) {
    clearInterval(raceState.botTimer);
  }

  const user = getUser(currentUser);
  user.stats.races += 1;

  const elapsedMin = Math.max((Date.now() - raceState.startTimeMs) / 60000, 1 / 60);
  const words = raceState.prompt.length / 5;
  const wpm = Math.max(1, Math.round(words / elapsedMin));
  const coinReward = Math.max(1, Math.floor(wpm / 5));
  user.stats.bestWpm = Math.max(user.stats.bestWpm, wpm);

  if (playerWon) {
    user.stats.wins += 1;
    user.coins += coinReward;
    el.raceResult.textContent = `You won! +${coinReward} coins. WPM: ${wpm}`;
    el.raceResult.style.color = "#4ade80";
  } else {
    user.coins += coinReward;
    el.raceResult.textContent = `You lost. +${coinReward} coins. WPM: ${wpm}`;
    el.raceResult.style.color = "#facc15";
  }

  saveData();
  updateUserInfo();
  renderShop();
  el.startRaceBtn.disabled = false;
  setTimeout(() => {
    el.countdownText.textContent = "";
  }, 800);
}

el.showLoginBtn.addEventListener("click", () => {
  el.showLoginBtn.classList.add("active");
  el.showSignupBtn.classList.remove("active");
  el.loginForm.classList.remove("hidden");
  el.signupForm.classList.add("hidden");
  setMessage("");
});

el.showSignupBtn.addEventListener("click", () => {
  el.showSignupBtn.classList.add("active");
  el.showLoginBtn.classList.remove("active");
  el.signupForm.classList.remove("hidden");
  el.loginForm.classList.add("hidden");
  setMessage("");
});

el.signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value;
  signup(username, password);
});

el.loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  login(username, password);
});

el.logoutBtn.addEventListener("click", () => {
  currentUser = null;
  state.session = null;
  saveData();
  showAuth();
});

el.goRaceBtn.addEventListener("click", () => {
  showGameSection("race");
});

el.goShopBtn.addEventListener("click", () => {
  showGameSection("shop");
});

el.goProfileBtn.addEventListener("click", () => {
  showGameSection("profile");
});

el.backFromRaceBtn.addEventListener("click", () => {
  showGameSection("menu");
});

el.backFromShopBtn.addEventListener("click", () => {
  showGameSection("menu");
});

el.backFromProfileBtn.addEventListener("click", () => {
  showGameSection("menu");
});

el.startRaceBtn.addEventListener("click", () => {
  startRace();
});

el.typingInput.addEventListener("input", () => {
  if (!raceState || !raceState.started || raceState.finished) return;
  const text = el.typingInput.value;
  const growth = text.length - raceState.lastInput.length;

  if (growth > 1) {
    el.typingInput.value = raceState.lastInput;
    el.raceResult.textContent = "Pasting is disabled during races.";
    el.raceResult.style.color = "#f87171";
    return;
  }

  raceState.lastInput = text;
  const pct = getProgress(text, raceState.prompt);
  raceState.playerPct = pct;
  el.playerProgress.textContent = `${Math.floor(pct)}%`;
  el.playerBar.style.width = `${pct}%`;
  if (pct >= 100) {
    finishRace(true);
  }
});

el.typingInput.addEventListener("paste", (event) => {
  if (!raceState || !raceState.started || raceState.finished) return;
  event.preventDefault();
  el.raceResult.textContent = "Pasting is disabled during races.";
  el.raceResult.style.color = "#f87171";
});

el.typingInput.addEventListener("drop", (event) => {
  if (!raceState || !raceState.started || raceState.finished) return;
  event.preventDefault();
  el.raceResult.textContent = "Drag and drop is disabled during races.";
  el.raceResult.style.color = "#f87171";
});

el.saveGradientBtn.addEventListener("click", () => {
  if (!currentUser) return;
  const user = getUser(currentUser);
  const angleRaw = Number(el.gradAngle.value);
  if (Number.isNaN(angleRaw) || angleRaw < 0 || angleRaw > 360) {
    setGradientMessage("Angle must be between 0 and 360.", true);
    return;
  }
  if (user.coins < 50) {
    setGradientMessage("You need 50 coins to save a gradient.", true);
    return;
  }

  user.coins -= 50;
  user.customGradient = {
    color1: el.gradColor1.value,
    color2: el.gradColor2.value,
    angle: Math.round(angleRaw),
  };
  saveData();
  setGradientMessage("Gradient saved. -50 coins");
  updateUserInfo();
  renderShop();

  if (user.theme === "custom-gradient") {
    applyTheme("custom-gradient", user);
  }
});

function boot() {
  migrateUsers();
  if (state.session && getUser(state.session)) {
    currentUser = state.session;
    showGame();
  } else {
    showAuth();
  }
}

boot();
