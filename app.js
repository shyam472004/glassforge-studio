const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const templates = {
  finance: {
    name: "Aurora Bank", greeting: "Good evening", label: "Total balance", value: "₹84,250",
    meta: "▲ 12.4% this month", list: "Recent activity",
    quick: [["↗", "Send"], ["↙", "Request"], ["▦", "Cards"], ["•••", "More"]],
    rows: [["☕", "Coffee House", "Today · Food", "-₹240"], ["💼", "Salary credit", "Yesterday · Income", "+₹62,000"], ["🎬", "Movie night", "Mon · Fun", "-₹499"]],
  },
  health: {
    name: "PulseFit", greeting: "Stay active", label: "Steps today", value: "8,432",
    meta: "▲ 84% of daily goal", list: "Your progress",
    quick: [["♥", "Heart"], ["◐", "Sleep"], ["⚡", "Energy"], ["◎", "Goals"]],
    rows: [["🏃", "Morning run", "5.2 km · 32 min", "320 kcal"], ["💧", "Water intake", "6 of 8 glasses", "75%"], ["🧘", "Mindful break", "10 min session", "Done"]],
  },
  music: {
    name: "Waveform", greeting: "Made for you", label: "Now playing", value: "Midnight City",
    meta: "♪ Neon Coast — 2:14 left", list: "Up next",
    quick: [["♡", "Liked"], ["▤", "Playlists"], ["⌕", "Search"], ["♫", "Radio"]],
    rows: [["🎧", "Glass Hearts", "Luna Rey", "3:42"], ["🌙", "Night Drive", "Vector Club", "4:05"], ["✨", "Golden Hour", "Aria Vale", "3:18"]],
  },
  travel: {
    name: "Voyage", greeting: "Ready to explore?", label: "Next trip", value: "Pondicherry",
    meta: "✈ 3 days · Beach + French Quarter", list: "Trip plan",
    quick: [["✈", "Flights"], ["⌂", "Stays"], ["◎", "Places"], ["▦", "Budget"]],
    rows: [["🏖", "Rock Beach", "Sunrise walk", "Day 1"], ["☕", "Café des Arts", "Breakfast stop", "Day 2"], ["🛶", "Paradise Beach", "Boat ride", "Day 3"]],
  },
};

const state = { template: "finance", accent: "#7c5cff", blur: 18, opacity: 16, radius: 24, glow: 35 };

function renderTemplate() {
  const t = templates[state.template];
  $("#appName").value = t.name;
  $("#previewName").textContent = t.name;
  $("#greeting").textContent = t.greeting;
  $("#heroLabel").textContent = t.label;
  $("#heroValue").textContent = t.value;
  $("#heroMeta").textContent = t.meta;
  $("#listTitle").textContent = t.list;
  $("#quickRow").innerHTML = t.quick.map(([i, label]) =>
    `<div class="quick glass-card"><b>${i}</b>${label}</div>`).join("");
  $("#rows").innerHTML = t.rows.map(([i, title, sub, amt]) =>
    `<div class="row glass-card"><span class="icon">${i}</span><div><strong>${title}</strong><small>${sub}</small></div><strong>${amt}</strong></div>`).join("");
}

function cssText() {
  return `.glass-card {
  background: rgba(255, 255, 255, ${(state.opacity / 100).toFixed(2)});
  backdrop-filter: blur(${state.blur}px) saturate(170%);
  -webkit-backdrop-filter: blur(${state.blur}px) saturate(170%);
  border: 1px solid rgba(255, 255, 255, ${(0.18 + state.glow / 200).toFixed(2)});
  border-radius: ${state.radius}px;
  box-shadow:
    0 18px 44px rgba(0, 0, 0, 0.25),
    0 0 ${Math.round(state.glow * 0.46)}px ${state.accent}73,
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

.accent-button {
  background: linear-gradient(135deg, ${state.accent}, #00a8ff);
  color: #fff;
  border-radius: 999px;
}`;
}

function apply() {
  const root = document.documentElement.style;
  root.setProperty("--accent", state.accent);
  root.setProperty("--blur", state.blur + "px");
  root.setProperty("--glass-alpha", state.opacity / 100);
  root.setProperty("--radius", state.radius + "px");
  root.setProperty("--glow", state.glow / 100);
  $("#blurOut").textContent = state.blur + "px";
  $("#opacityOut").textContent = state.opacity + "%";
  $("#radiusOut").textContent = state.radius + "px";
  $("#glowOut").textContent = state.glow + "%";
  $("#cssOut").textContent = cssText();
}

$$("[data-template]").forEach((btn) => btn.addEventListener("click", () => {
  $$("[data-template]").forEach((b) => b.classList.toggle("active", b === btn));
  state.template = btn.dataset.template;
  renderTemplate();
}));

$$(".swatch").forEach((btn) => btn.addEventListener("click", () => {
  $$(".swatch").forEach((b) => b.classList.toggle("active", b === btn));
  state.accent = btn.dataset.accent;
  $("#customAccent").value = state.accent;
  apply();
}));
$("#customAccent").addEventListener("input", (e) => { state.accent = e.target.value; apply(); });
$("#appName").addEventListener("input", (e) => { $("#previewName").textContent = e.target.value || "My App"; });

for (const key of ["blur", "opacity", "radius", "glow"]) {
  $("#" + key).addEventListener("input", (e) => { state[key] = Number(e.target.value); apply(); });
}

$$("[data-compare]").forEach((btn) => btn.addEventListener("click", () => {
  $$("[data-compare]").forEach((b) => b.classList.toggle("active", b === btn));
  $("#phone").classList.toggle("before", btn.dataset.compare === "before");
}));

function surprise() {
  const accents = ["#7c5cff", "#00c2ff", "#00d9a5", "#ff7a59", "#ff4d8d", "#ffb020", "#4d7cff"];
  const keys = Object.keys(templates);
  state.accent = accents[Math.floor(Math.random() * accents.length)];
  state.blur = 12 + Math.floor(Math.random() * 18);
  state.opacity = 10 + Math.floor(Math.random() * 22);
  state.radius = 16 + Math.floor(Math.random() * 22);
  state.glow = 15 + Math.floor(Math.random() * 70);
  state.template = keys[Math.floor(Math.random() * keys.length)];
  for (const key of ["blur", "opacity", "radius", "glow"]) $("#" + key).value = state[key];
  $("#customAccent").value = state.accent;
  $$("[data-template]").forEach((b) => b.classList.toggle("active", b.dataset.template === state.template));
  $$(".swatch").forEach((b) => b.classList.toggle("active", b.dataset.accent === state.accent));
  renderTemplate();
  apply();
}
$("#surprise").addEventListener("click", surprise);
$("#surpriseTop").addEventListener("click", () => { surprise(); $("#studio").scrollIntoView({ behavior: "smooth" }); });

$("#themeToggle").addEventListener("click", (e) => {
  const light = document.body.classList.toggle("light");
  e.currentTarget.textContent = light ? "☾ Dark" : "☀ Light";
});

$("#copyCss").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssText());
    $("#copyMsg").textContent = "Copied — paste it into your project ✓";
  } catch {
    $("#copyMsg").textContent = "Select the CSS above and copy it manually.";
  }
});

renderTemplate();
apply();
