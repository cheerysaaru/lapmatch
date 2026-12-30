// LapMatch matching: turns answers into laptop picks. Shared by index.html and demo.html.
// The laptops live in laptops.js.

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
const money = (n) => new Intl.NumberFormat(COUNTRIES[country].locale, { style: "currency", currency: COUNTRIES[country].currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
const storage = (gb) => (gb >= 1024 ? gb / 1024 + " TB" : gb + " GB");
const withArticle = (gpu) => (gpu < 2 ? "" : gpu === 2 ? "an " : "a ") + GPU_NAMES[gpu];
const listWords = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1));

// ---- Matching ----

function buildNeed(answers) {
  const uses = answers.uses.map((key) => USES[key]);
  const need = {
    cpu: Math.max(...uses.map((u) => u.cpu), answers.cpu ?? 0),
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

// Systems that Photoshop, Premiere and similar apps are not made for.
const NO_DESKTOP_APPS = { chrome: "ChromeOS", linux: "Linux" };

// Things the laptop must have, apart from price.
function specGaps(laptop, need) {
  const gaps = [];
  if (laptop.cpu < need.cpu) gaps.push("The processor is slower than you need");
  if (laptop.gpu < need.gpu) gaps.push(`It has ${withArticle(laptop.gpu)}; you need ${withArticle(need.gpu)}`);
  if (need.games && laptop.os !== "windows") gaps.push(`Valorant and many other PC games don't run on ${{ mac: "a Mac", chrome: "a Chromebook", arm: "this type of processor", linux: "Linux" }[laptop.os]}`);
  if (need.desktopApps && NO_DESKTOP_APPS[laptop.os]) gaps.push(`Runs ${NO_DESKTOP_APPS[laptop.os]}, so desktop apps like Photoshop or Premiere won't install`);
  if (laptop.ram < need.ram && !canAddRam(laptop, need)) gaps.push(`${laptop.ram} GB RAM; you need ${need.ram} GB`);
  if (shortSsd(laptop, need)) gaps.push(`${storage(laptop.ssd)} storage; you need ${storage(need.ssd)}`);
  return gaps;
}

// How far short it falls: one point per level or missing spec.
function shortfall(laptop, need) {
  return Math.max(0, need.cpu - laptop.cpu) + Math.max(0, need.gpu - laptop.gpu)
    + (laptop.ram < need.ram && !canAddRam(laptop, need) ? 1 : 0) + (shortSsd(laptop, need) ? 1 : 0)
    + (need.games && laptop.os !== "windows" ? 3 : 0) + (need.desktopApps && NO_DESKTOP_APPS[laptop.os] ? 3 : 0);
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
  if (NO_DESKTOP_APPS[laptop.os]) list.push(`Runs ${NO_DESKTOP_APPS[laptop.os]}, not Windows, so check your apps work on it`);
  if (laptop.lowRes) list.push("Low-resolution screen (1366 x 768), so text looks less sharp");
  if (need.cad && laptop.os !== "windows") list.push("Some CAD apps, such as SolidWorks, need a regular Windows laptop");
  if (laptop.from) list.push(`This price comes from ${withThe(COUNTRIES[laptop.from].name)}, so check that it is sold near you and what it costs`);
  if (answers.brands?.length && !answers.brands.includes(laptop.brand)) list.push(`It isn't ${answers.brands.join(" or ")}, which you asked for`);
  missingParts(laptop, answers).forEach((w) => list.push(`${w.field === "cpuName" ? "Its processor isn't" : "Its graphics chip isn't"} ${w.what}, which you asked for`));
  return list;
}

// Exact processors or graphics they named that this laptop doesn't have.
const missingParts = (laptop, answers) => (answers.wanted ?? []).filter((w) => !w.accept.includes(laptop[w.field]));

function match(answers) {
  const need = buildNeed(answers);
  const scored = LAPTOPS.filter((l) => l.country === answers.country).map((laptop) => {
    const gaps = specGaps(laptop, need);
    const over = Math.max(0, laptop.price - answers.budget);
    const trade = tradeOffs(laptop, need, answers);
    const extra = laptop.gpu - need.gpu > 0 ? laptop.gpu - need.gpu : 0;
    const short = shortfall(laptop, need);
    const wrongBrand = answers.brands?.length && !answers.brands.includes(laptop.brand) ? 55 : 0;
    const wrongParts = missingParts(laptop, answers).length * 30;
    const score = wrongBrand + wrongParts + short * 100 + (over ? 60 + (over / answers.budget) * 200 : 0) + trade.length * 15 + extra * 4 + (laptop.price / answers.budget) * 6;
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
