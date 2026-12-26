// LapMatch quiz. The laptops live in laptops.js.

const GPU_NAMES = ["basic built-in graphics", "strong built-in graphics", "entry gaming graphics card", "mid-range gaming graphics card", "high-end graphics card"];
const CPU_NAMES = ["", "basic processor", "everyday processor", "fast processor", "very fast processor"];

const USES = {
  study: { label: "Study and office work", note: "Browsing, documents, video calls", cpu: 1, gpu: 0, ram: 8, ssd: 256 },
  code: { label: "Coding", note: "Web, Python, Java, college projects", cpu: 2, gpu: 0, ram: 16 },
  light: { label: "Light games", note: "Valorant, CS2, Minecraft", cpu: 2, gpu: 1, ram: 16 },
  heavy: { label: "Heavy games", note: "Big new releases at good settings", cpu: 3, gpu: 3, ram: 16 },
  photo: { label: "Photo and graphic design", note: "Photoshop, Illustrator, Figma", cpu: 2, gpu: 1, ram: 16, colour: true },
  video: { label: "Video editing", note: "Premiere Pro, DaVinci Resolve", cpu: 3, gpu: 2, ram: 16, colour: true },
  threed: { label: "3D and CAD", note: "Blender, AutoCAD, SolidWorks", cpu: 3, gpu: 2, ram: 16 },
};

let country = "IN";
const money = (n) => new Intl.NumberFormat(COUNTRIES[country].locale, { style: "currency", currency: COUNTRIES[country].currency, maximumFractionDigits: 0 }).format(n);
const storage = (gb) => (gb >= 1024 ? gb / 1024 + " TB" : gb + " GB");
const withArticle = (gpu) => (gpu < 2 ? "" : gpu === 2 ? "an " : "a ") + GPU_NAMES[gpu];
const listWords = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1));

// ---- Matching ----

function buildNeed(answers) {
  const uses = answers.uses.map((key) => USES[key]);
  const need = {
    cpu: Math.max(...uses.map((u) => u.cpu)),
    gpu: Math.max(...uses.map((u) => u.gpu), answers.gpu),
    ram: Math.max(...uses.map((u) => u.ram), answers.ram),
    ssd: Math.max(...uses.map((u) => u.ssd ?? 512), answers.ssd),
    colour: uses.some((u) => u.colour),
    games: answers.uses.includes("light") || answers.uses.includes("heavy"),
    cad: answers.uses.includes("threed"),
    desktopApps: ["photo", "video", "threed"].some((u) => answers.uses.includes(u)),
  };
  if (answers.years === "long") need.ram = Math.max(need.ram, 16);
  return need;
}

// 8 GB with room to add more is a trade-off, not a dealbreaker.
const canAddRam = (laptop, need) => laptop.upgradable && laptop.ram >= 8 && need.ram <= 16;
const shortSsd = (laptop, need) => laptop.ssd < need.ssd * 0.95; // shops write 500 GB and 512 GB for the same size

// Things the laptop must have, apart from price.
function specGaps(laptop, need) {
  const gaps = [];
  if (laptop.cpu < need.cpu) gaps.push("The processor is slower than your work needs");
  if (laptop.gpu < need.gpu) gaps.push(`It has ${withArticle(laptop.gpu)}; you need ${withArticle(need.gpu)}`);
  if (need.games && laptop.os !== "windows") gaps.push(`Valorant and many other PC games don't run on ${{ mac: "a Mac", chrome: "a Chromebook", arm: "this type of processor" }[laptop.os]}`);
  if (need.desktopApps && laptop.os === "chrome") gaps.push("Runs ChromeOS, so desktop apps like Photoshop or Premiere won't install");
  if (laptop.ram < need.ram && !canAddRam(laptop, need)) gaps.push(`${laptop.ram} GB RAM; you need ${need.ram} GB`);
  if (shortSsd(laptop, need)) gaps.push(`${storage(laptop.ssd)} storage; you need ${storage(need.ssd)}`);
  return gaps;
}

// How far short it falls: one point per level or missing spec.
function shortfall(laptop, need) {
  return Math.max(0, need.cpu - laptop.cpu) + Math.max(0, need.gpu - laptop.gpu)
    + (laptop.ram < need.ram && !canAddRam(laptop, need) ? 1 : 0) + (shortSsd(laptop, need) ? 1 : 0)
    + (need.games && laptop.os !== "windows" ? 3 : 0) + (need.desktopApps && laptop.os === "chrome" ? 3 : 0);
}

// Things that are nice to have.
function tradeOffs(laptop, need, answers) {
  const list = [];
  const maxKg = answers.carry === "daily" ? 1.7 : answers.carry === "sometimes" ? 2.3 : 99;
  if (laptop.kg === null && answers.carry === "daily") list.push("Its weight isn't listed, so check it before you buy");
  if (laptop.kg > maxKg) list.push(`${laptop.kg} kg is heavy for how often you'll carry it`);
  if (answers.size === "small" && laptop.inch > 14.5) list.push(`${laptop.inch} inch screen, larger than you wanted`);
  if (answers.size === "large" && laptop.inch < 15) list.push(`${laptop.inch} inch screen, smaller than you wanted`);
  if (need.colour && laptop.colour === false) list.push("Screen colours aren't accurate enough for serious design work");
  if (need.colour && laptop.colour === null) list.push("Its screen colour accuracy isn't listed");
  if (laptop.ram < need.ram && canAddRam(laptop, need)) list.push(`${laptop.ram} GB RAM now, but you can add more later`);
  if (laptop.os === "chrome") list.push("Runs ChromeOS, not Windows, so check your apps work on it");
  if (laptop.lowRes) list.push("Low-resolution screen (1366 x 768), so text looks less sharp");
  if (need.cad && laptop.os !== "windows") list.push("Some CAD apps, such as SolidWorks, need a regular Windows laptop");
  return list;
}

function match(answers) {
  const need = buildNeed(answers);
  const scored = LAPTOPS.filter((l) => l.country === answers.country).map((laptop) => {
    const gaps = specGaps(laptop, need);
    const over = Math.max(0, laptop.price - answers.budget);
    const trade = tradeOffs(laptop, need, answers);
    const extra = laptop.gpu - need.gpu > 0 ? laptop.gpu - need.gpu : 0;
    const short = shortfall(laptop, need);
    const score = short * 100 + (over ? 60 + (over / answers.budget) * 200 : 0) + trade.length * 15 + extra * 4 + (laptop.price / answers.budget) * 6;
    return { laptop, gaps, short, over, trade, score };
  });
  const picks = scored
    .filter((s) => s.laptop.price <= answers.budget * 1.2 && s.short <= 2)
    .sort((a, b) => a.score - b.score)
    // Show each model once, in its best version for this buyer.
    .filter((s, i, all) => all.findIndex((o) => o.laptop.name === s.laptop.name && o.laptop.model === s.laptop.model) === i)
    .slice(0, 3);
  const fits = scored.filter((s) => !s.gaps.length).sort((a, b) => a.laptop.price - b.laptop.price);
  return { need, picks, cheapestFit: fits[0]?.laptop ?? null };
}

function reasons(pick, need, answers) {
  const { laptop, gaps, over } = pick;
  const out = [];
  if (!gaps.length) out.push(`Handles ${listWords(answers.uses.map((k) => USES[k].label.toLowerCase().replace("3d and cad", "3D and CAD")))}`);
  if (laptop.ram >= need.ram) out.push(laptop.ram > need.ram ? `${laptop.ram} GB RAM, more than you need today` : `${laptop.ram} GB RAM, which is what you need`);
  if (answers.carry === "daily" && laptop.kg !== null && laptop.kg <= 1.7) out.push(`${laptop.kg} kg, fine to carry every day`);
  if (need.colour && laptop.colour) out.push("Accurate screen colours for design and editing");
  if (laptop.price < answers.budget * 0.98) out.push(`${money(answers.budget - laptop.price)} under your budget`);
  return out;
}

// ---- Quiz ----

const quiz = document.getElementById("quiz");
const results = document.getElementById("results");
const steps = [...quiz.querySelectorAll(".step")];
const backBtn = document.getElementById("back");
const nextBtn = document.getElementById("next");
const errorEl = document.getElementById("quiz-error");
let current = 0;

document.getElementById("use-options").innerHTML = Object.entries(USES)
  .map(([key, u]) => `<label class="option"><input type="checkbox" name="uses" value="${key}"><span><strong>${u.label}</strong><small>${u.note}</small></span></label>`)
  .join("");

document.getElementById("country-options").innerHTML = Object.entries(COUNTRIES)
  .map(([code, c]) => `<label class="option"><input type="radio" name="country" value="${code}"${code === country ? " checked" : ""}><span><strong>${c.name}</strong><small>${LAPTOPS.filter((l) => l.country === code).length} laptops</small></span></label>`)
  .join("");
document.getElementById("checked-date").textContent = PRICES_CHECKED;

function showBudget() {
  document.getElementById("budget-value").textContent = money(Number(quiz.budget.value));
}

function setCountry(code) {
  country = code;
  const c = COUNTRIES[code];
  Object.assign(quiz.budget, { min: c.min, max: c.max, step: c.step });
  quiz.budget.value = c.start;
  document.getElementById("budget-min").textContent = money(c.min);
  document.getElementById("budget-max").textContent = money(c.max);
  showBudget();
}

quiz.budget.addEventListener("input", showBudget);
document.getElementById("country-options").addEventListener("change", (event) => setCountry(event.target.value));

function showStep(index, focus = true) {
  current = index;
  steps.forEach((step, i) => { step.hidden = i !== index; });
  document.getElementById("progress-text").textContent = `Question ${index + 1} of ${steps.length}`;
  document.getElementById("progress-fill").style.width = ((index + 1) / steps.length) * 100 + "%";
  backBtn.hidden = index === 0;
  nextBtn.textContent = index === steps.length - 1 ? "Show my laptops" : "Next";
  errorEl.textContent = "";
  if (focus) steps[index].querySelector("legend").focus();
}

function readAnswers() {
  const data = new FormData(quiz);
  return {
    country: data.get("country"),
    uses: data.getAll("uses"),
    budget: Number(data.get("budget")),
    carry: data.get("carry"),
    size: data.get("size"),
    years: data.get("years"),
    ram: Number(data.get("ram")),
    ssd: Number(data.get("ssd")),
    gpu: Number(data.get("gpu")),
  };
}

function pickCard(pick, index, need, answers) {
  const { laptop, gaps, over, trade } = pick;
  const cons = [...(over ? [`${money(over)} over your budget`] : []), ...gaps, ...trade];
  const compromise = gaps.length > 0 || over > 0;
  const verdict = compromise ? "A compromise" : cons.length ? "Good fit, with a trade-off" : "Fits everything you asked for";
  return `<article class="pick${index === 0 && !compromise ? " best" : ""}">
    <div class="pick-head"><h3>${laptop.name}</h3><span class="price">${money(laptop.price)}</span></div>
    <p class="verdict${compromise ? " compromise" : ""}">${verdict}</p>
    <p class="specs">${laptop.cpuName}, ${laptop.gpuName}, ${laptop.ram} GB RAM, ${storage(laptop.ssd)} storage, ${laptop.inch} inch${laptop.kg === null ? "" : `, ${laptop.kg} kg`}${laptop.model ? `. Model ${laptop.model}` : ""}</p>
    <ul>${reasons(pick, need, answers).map((r) => `<li>${r}</li>`).join("")}</ul>
    ${cons.length ? `<ul class="cons">${cons.map((c) => `<li>${c}</li>`).join("")}</ul>` : ""}
  </article>`;
}

function showResults() {
  const answers = readAnswers();
  const { need, picks, cheapestFit } = match(answers);
  const hasFit = picks.some((p) => !p.gaps.length && !p.over);

  let notice = "";
  if (!hasFit) {
    const closest = picks.length > 1 ? "These come closest." : "This one comes closest.";
    notice = cheapestFit
      ? `Nothing in our list does all of this for ${money(answers.budget)}. The cheapest one that does costs ${money(cheapestFit.price)}. ${picks.length ? closest : ""}`
      : `No laptop in our list has everything you asked for. ${picks.length ? closest : "Try fewer must-have specs."}`;
  }

  const title = picks.length === 0 ? "No match yet" : picks.length === 1 ? "Your closest laptop" : `Your ${picks.length} laptops`;
  results.innerHTML = `
    <h2 id="results-title" tabindex="-1">${title}</h2>
    <div class="need">
      <h3>What you need, in specs</h3>
      <ul>
        <li>${CPU_NAMES[need.cpu][0].toUpperCase() + CPU_NAMES[need.cpu].slice(1)} or better</li>
        <li>${need.ram} GB RAM and ${storage(need.ssd)} SSD</li>
        <li>${GPU_NAMES[need.gpu][0].toUpperCase() + GPU_NAMES[need.gpu].slice(1)}${need.gpu < 2 ? ", so don't pay extra for a graphics card" : ""}</li>
        ${need.colour ? "<li>A screen with accurate colours</li>" : ""}
      </ul>
    </div>
    ${notice ? `<p class="notice">${notice}</p>` : ""}
    ${picks.map((p, i) => pickCard(p, i, need, answers)).join("")}
    <div class="results-nav">
      <button type="button" class="btn-main" id="edit">Change my answers</button>
      <button type="button" class="btn-quiet" id="restart">Start again</button>
    </div>`;
  quiz.hidden = true;
  results.hidden = false;
  window.scrollTo(0, 0);
  document.getElementById("results-title").focus({ preventScroll: true });

  const reopen = () => { results.hidden = true; quiz.hidden = false; showStep(0); };
  document.getElementById("edit").addEventListener("click", reopen);
  document.getElementById("restart").addEventListener("click", () => {
    quiz.reset();
    setCountry("IN");
    reopen();
  });
}

quiz.addEventListener("submit", (event) => {
  event.preventDefault();
  if (current === 1 && !readAnswers().uses.length) {
    errorEl.textContent = "Pick at least one thing you'll use it for.";
    return;
  }
  if (current < steps.length - 1) showStep(current + 1);
  else showResults();
});
backBtn.addEventListener("click", () => showStep(current - 1));

setCountry(country);
showStep(0, false);
