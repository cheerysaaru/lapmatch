// LapMatch, the full flow: answer, sign in, see the picks and why, see one laptop in full.
// Laptops come from laptops.js, the country names from places.js and the matching from match.js.
//
// PREVIEW: sign-in only pretends here, inside this browser. Before launch a server must check the
// Google sign-in and send the picks only after that, because the browser alone can be bypassed.

const STORE = "lapmatch-preview-3";

const $ = (id) => document.getElementById(id);
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const cap = (text) => text[0].toUpperCase() + text.slice(1);
const sheet = $("sheet");

const CARRY = { daily: "Carry it every day", sometimes: "Carry it sometimes", desk: "Keep it on a desk" };
const SIZE = { small: "Small screen", large: "Large screen", any: "Any screen size" };
const YEARS = { short: "Last 2 to 3 years", long: "Last 4 years or more" };

// ---- The glowing laptop ----

// Five rows of keys and a trackpad: six parts that light up as questions are answered.
function laptopArt(screen, lit = true) {
  const on = lit ? " on" : "";
  const row = (r) => `<div class="keys${on}">${Array.from({ length: 13 }, (_, c) => `<i style="--d:${c + r * 2}"></i>`).join("")}</div>`;
  return `<div class="laptop"><div class="lid"><div class="screen">${screen}</div></div>
    <div class="deck-box" aria-hidden="true"><div class="deck">${[0, 1, 2, 3, 4].map(row).join("")}<div class="pad${on}"></div></div></div></div>`;
}

const inOwnMoney = (l) => new Intl.NumberFormat(COUNTRIES[l.country].locale, { style: "currency", currency: COUNTRIES[l.country].currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(l.price);

// ---- What this browser remembers ----

const fresh = () => ({ signedIn: false, pending: null, opened: null });
let state = fresh();
try { state = { ...state, ...JSON.parse(localStorage.getItem(STORE)) }; } catch { /* storage blocked: start fresh */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { /* works until the page is closed */ } };
const useNames = (uses) => cap(listWords(uses.map((k) => USES[k].label.toLowerCase().replace("3d and cad", "3D and CAD"))));

// ---- "Anything you already want?": reading what they typed ----

const BRANDS = [...new Set(LAPTOPS.map((l) => l.brand))];

function readOwn(text) {
  const want = { ram: 0, ssd: 0, gpu: 0, cpu: 0, brands: [], wanted: [], ask: [], hdd: false, find: [], heard: [], unclear: false, negative: false };
  let rest = " " + text.toLowerCase() + " ";
  if (/\b(no|not|don'?t|avoid|except|without|never)\b/.test(rest)) return { ...want, unclear: true, negative: true };
  const take = (pattern, use) => { rest = rest.replace(pattern, (...m) => { use(m); return " "; }); };

  const named = { cpu: [], gpu: [] };
  PARTS_TO_READ.forEach((part) => take(part.read, () => {
    if (part.kind === "ask") want.ask.push(part.text);
    else if (part.kind === "hdd") want.hdd = true;
    else named[part.kind].push(part);
  }));
  take(/\b([2-9]\d{3})\s*(?:mhz|hz|mt\/s)/g, (m) => { want.ask.push(`${m[1]} MHz RAM`); });
  // A named part also sets how strong the laptop must be, so the closest picks are no weaker.
  const levels = (part) => LAPTOPS.filter((l) => part.accept.includes(l.cpuName)).map((l) => l.cpu);
  if (named.cpu.length) {
    want.cpu = Math.min(...named.cpu.flatMap(levels));
    want.wanted.push({ field: "cpuName", what: named.cpu.map((p) => p.text).join(" or "), accept: named.cpu.flatMap((p) => p.accept) });
  }
  if (named.gpu.length) {
    want.gpu = Math.min(...named.gpu.map((p) => p.level));
    want.wanted.push({ field: "gpuName", what: named.gpu.map((p) => p.text).join(" or "), accept: named.gpu.flatMap((p) => p.accept) });
  }

  take(/(\d+(?:\.\d+)?)\s*tb\b/g, (m) => { want.ssd = Math.max(want.ssd, m[1] * 1024); });
  take(/(\d+)\s*(?:gb)?\s*(?:of\s+)?(?:ram|memory)\b/g, (m) => { want.ram = Math.max(want.ram, Number(m[1])); });
  take(/(\d+)\s*gb\b/g, (m) => {
    const gb = Number(m[1]);
    if (gb >= 128) want.ssd = Math.max(want.ssd, gb); else want.ram = Math.max(want.ram, gb);
  });
  take(/\b(rtx|gtx|nvidia|geforce|(?:separate |dedicated )?graphics? card|dedicated graphics|separate graphics|gpu)\b/g, () => { want.gpu = Math.max(want.gpu, 2); });
  take(/\bmac ?book\b|\bmac\b/g, () => { if (!want.brands.includes("Apple")) want.brands.push("Apple"); });
  take(/\bsurface(?: (?:laptop|pro))?\b/g, () => { if (!want.brands.includes("Microsoft")) want.brands.push("Microsoft"); });
  BRANDS.forEach((brand) => take(new RegExp(`\\b${brand.toLowerCase()}\\b`, "g"), () => { if (!want.brands.includes(brand)) want.brands.push(brand); }));

  rest = rest.replace(/\b(at least|atleast|minimum|min|more|or|and|with|i|want|need|a|an|the|laptop|only|please|ram|memory|storage|ssd|processor|cpu|graphics|mhz|brand|of|from|bro|should|have|be|it|must)\b/g, " ");
  want.unclear = /[\p{L}\d]/u.test(rest);
  if (want.ram) want.find.push(`${want.ram} GB RAM or more`);
  if (want.ssd) want.find.push(`${storage(want.ssd)} storage or more`);
  want.wanted.forEach((w) => want.find.push(w.what));
  if (want.gpu && !named.gpu.length) want.find.push("a separate graphics card");
  if (want.brands.length) want.find.push(want.brands.join(" or "));
  want.ask = [...new Set(want.ask)];
  want.heard = [...want.find, ...want.ask, ...(want.hdd ? ["a hard disk"] : [])];
  return want;
}

function showHeard() {
  const text = $("own").value.trim();
  const want = readOwn(text);
  let message = "";
  if (want.negative) message = "Write what you want, not what you don't want. For example: HP, 16 GB RAM.";
  else if (want.heard.length) message = [
    want.find.length ? `We'll look for ${listWords(want.find)}.` : "",
    want.ask.length ? `Our list doesn't say which laptops have ${want.ask.join(" or ")}, so we'll remind you to ask the shop.` : "",
    want.hdd ? "No laptop in our list has a hard disk. They all have an SSD, which is faster." : "",
    want.unclear ? "We can't use the rest yet." : "",
  ].filter(Boolean).join(" ");
  else if (text) message = "We can use a processor, graphics card, RAM, SSD or brand here.";
  $("own-heard").textContent = message;
}

// Options that match what they are typing, taken from the laptops in the chosen country.
let options = [];   // what the open list shows
let optionStart = 0; // where the words being replaced begin
let active = -1;

const squash = (text) => text.toLowerCase().replace(/[^\p{L}\d]/gu, "");

function allOptions() {
  const here = inCountry().sort((x, y) => x.price - y.price);
  const rams = [...new Set(here.map((l) => l.ram))].sort((x, y) => x - y);
  return [
    ...rams.map((gb) => ({ text: `${gb} GB RAM`, group: "ram", keys: [`${gb}gbram`, `${gb}ram`, `ram${gb}gb`, `memory${gb}gb`], has: (l) => l.ram >= gb, closest: (l) => l.ram === gb })),
    ...[256, 512, 1024, 2048].map((gb) => ({ text: `${storage(gb)} storage`, group: "ssd", keys: ["", "storage", "ssd"].flatMap((w) => [w + squash(storage(gb)), squash(storage(gb)) + w, parseInt(storage(gb)) + w]), has: (l) => l.ssd >= gb * 0.95, closest: (l) => l.ssd < gb * 1.5 })),
    { text: "Graphics card", group: "graphics", keys: ["graphicscard", "gpu", "rtx", "gtx", "nvidia", "geforce", "separategraphics", "dedicatedgraphics", "gamingcard"], has: (l) => l.gpu >= 2 },
    ...BRANDS.map((brand) => ({ text: brand, group: "brand", keys: [squash(brand), ...({ Apple: ["macbook"], Microsoft: ["surface"] }[brand] ?? [])], has: (l) => l.brand === brand })),
    ...PARTS.map((p) => ({ ...p, keys: [squash(p.text), squash(p.text.replace(/^(Intel|AMD|NVIDIA|Qualcomm) (Core )?/, ""))], has: p.accept ? (l) => p.accept.includes(l[p.kind === "cpu" ? "cpuName" : "gpuName"]) : null })),
  ].map((o) => {
    if (!o.has) return { ...o, count: 1 };
    const found = here.filter(o.has);
    const names = [...new Set([...found.filter(o.closest ?? o.has), ...found].map((l) => l.name))].slice(0, 2);
    const count = found.length ? `${found.length} ${found.length === 1 ? "laptop" : "laptops"}, like ${names.join(" and ")}` : `Not in our list for ${listName(country)}`;
    return { ...o, note: [o.note, count].filter(Boolean).join(". "), count: found.length };
  }).filter((o) => o.count || o.kind);
}

function closeOptions() {
  options = [];
  active = -1;
  $("own-list").hidden = true;
  $("own").setAttribute("aria-expanded", "false");
  $("own").removeAttribute("aria-activedescendant");
}

function openOptions(list, start) {
  // What we can really find in this country comes first.
  options = [...list.filter((o) => o.count), ...list.filter((o) => !o.count)];
  optionStart = start;
  $("own-list").innerHTML = options.map((o, i) => `<li role="option" id="own-option-${i}" aria-selected="false">${esc(o.text)}${o.note ? `<small>${esc(o.note)}</small>` : ""}</li>`).join("");
  $("own-list").hidden = false;
  $("own-list").scrollTop = 0;
  $("own").setAttribute("aria-expanded", "true");
}

function showOptions() {
  closeOptions();
  const text = $("own").value;
  if (readOwn(text).negative) return;
  const every = allOptions();
  // Try the longest run of words at the end first, so "HP 32gb ram" still finds 32 GB RAM.
  const from = text.lastIndexOf(",") + 1;
  for (const word of text.slice(from).matchAll(/\S+/g)) {
    const typed = squash(text.slice(from + word.index));
    if (!typed) continue;
    const words = plain(text.slice(from + word.index));
    const found = every.filter((o) => o.keys.some((key) => key.startsWith(typed)) || (o.words && words.every((w) => o.words.some((x) => (/^\d$/.test(w) ? x === w : x.startsWith(w))))));
    if (found.length) return openOptions(found, from + word.index);
  }
}

function moveOption(step) {
  const items = [...$("own-list").children];
  active = active < 0 && step < 0 ? items.length - 1 : (active + step + items.length) % items.length;
  items.forEach((item, i) => item.setAttribute("aria-selected", i === active));
  items[active].scrollIntoView({ block: "nearest" });
  $("own").setAttribute("aria-activedescendant", items[active].id);
}

function pickOption(index) {
  const before = $("own").value.slice(0, optionStart).replace(/[\s,]+$/, "");
  $("own").value = before ? `${before}, ${options[index].text}` : options[index].text;
  closeOptions();
  showHeard();
  showLive();
}

// ---- The questions ----

$("live-laptop").innerHTML = laptopArt('<div id="dots" aria-hidden="true"></div>', false);

$("use-options").innerHTML = Object.entries(USES).map(([key, use]) =>
  `<label class="tile"><input type="checkbox" name="uses" value="${key}"><span>${use.label}<small>${use.note}</small></span></label>`).join("");
const placeOptions = (own) => Object.entries(PLACES).filter(([code, p]) => (p.list === code) === own)
  .sort((x, y) => x[1].name.localeCompare(y[1].name)).map(([code, p]) => `<option value="${code}">${p.name}</option>`).join("");
$("place").innerHTML = `<optgroup label="With local prices">${placeOptions(true)}</optgroup><optgroup label="Other countries">${placeOptions(false)}</optgroup>`;

const inCountry = () => LAPTOPS.filter((l) => l.country === country);
const listName = (place) => withThe(PLACES[PLACES[place].list].name);
const moneyName = (code) => new Intl.NumberFormat("en", { style: "currency", currency: code, currencyDisplay: "name" }).formatToParts(2).find((p) => p.type === "currency").value;

// Say so when a country has no list of its own.
function borrowed(place) {
  const { name, list } = PLACES[place];
  if (list === place) return "";
  const { currency } = COUNTRIES[place];
  const converted = currency === COUNTRIES[list].currency ? "" : `, changed to ${moneyName(currency)}`;
  return `We don't have shop prices for ${withThe(name)} yet. These are prices from ${listName(place)}${converted}. Prices near you may differ, so check that the model is sold there.`;
}
$("ideas").innerHTML = [["processor", "Processor"], ["graphics", "Graphics"], ["ram", "RAM"], ["ssd", "SSD"], ["hdd", "Hard disk"]].map(([group, name]) => `<button type="button" value="${group}">${name}</button>`).join("");

const digits = (text) => Number(String(text).replace(/\D/g, ""));

function setBudget(amount, moveSlider = true) {
  $("budget").value = amount ? new Intl.NumberFormat(COUNTRIES[country].locale, { useGrouping: "always" }).format(amount) : "";
  if (moveSlider) $("range").value = amount || COUNTRIES[country].min;
}

function usePlace(place, budget = 0) {
  preparePlace(place);
  country = place;
  const c = COUNTRIES[country];
  $("place").value = place;
  $("borrowed").textContent = borrowed(place);
  $("count").textContent = `${inCountry().length} laptops from ${new Set(inCountry().map((l) => l.brand)).size} brands`;
  $("symbol").textContent = new Intl.NumberFormat(c.locale, { style: "currency", currency: c.currency, currencyDisplay: "narrowSymbol" }).formatToParts(1).find((p) => p.type === "currency").value;
  Object.assign($("range"), { min: c.min, max: c.max, step: c.step });
  setBudget(budget);
  // Only brands sold there, keeping the ones already picked. One brand alone is no choice.
  const picked = new FormData(sheet).getAll("brand");
  const brands = BRANDS.map((brand) => [brand, inCountry().filter((l) => l.brand === brand).length]).filter(([, n]) => n);
  $("q-brand").hidden = brands.length < 2;
  $("brand-options").innerHTML = brands.length < 2 ? "" : brands.map(([brand, n]) =>
    `<label class="tile"><input type="checkbox" name="brand" value="${brand}"${picked.includes(brand) ? " checked" : ""}><span>${brand}<small>${n} ${n === 1 ? "laptop" : "laptops"}</small></span></label>`).join("");
  $("budget").placeholder = `Example: ${new Intl.NumberFormat(c.locale, { useGrouping: "always" }).format(c.start)}`;
  // Dots run cheapest first. With many laptops, each dot stands for a few with about the same price.
  dotLaptops = inCountry().sort((x, y) => x.price - y.price);
  perDot = Math.ceil(dotLaptops.length / MOST_DOTS);
  $("dots").innerHTML = "<i></i>".repeat(Math.ceil(dotLaptops.length / perDot));
}

const MOST_DOTS = 108;
let dotLaptops = [];
let perDot = 1;

// Does this laptop fit what has been answered so far? Empty answers rule nothing out.
function fitsSoFar(l, a) {
  const maxKg = { daily: 1.7, sometimes: 2.3 }[a.carry] ?? Infinity;
  return l.price <= (a.budget || Infinity) && !specGaps(l, buildNeed(a)).length && !(l.kg > maxKg)
    && !(a.size === "small" && l.inch > 14.5) && !(a.size === "large" && l.inch < 15)
    && (!a.brands.length || a.brands.includes(l.brand)) && !missingParts(l, a).length;
}

function showLive() {
  const a = readSheet();
  const dots = $("dots").children;
  let n = 0;
  const lit = new Set();
  dotLaptops.forEach((l, i) => { if (fitsSoFar(l, a)) { n += 1; lit.add(Math.floor(i / perDot)); } });
  [...dots].forEach((dot, i) => { dot.className = lit.has(i) ? "fit" : ""; });
  const cheapest = dotLaptops.find((l) => fitsSoFar(l, { ...a, budget: 0 }));
  $("from").textContent = `The most you want to spend.${cheapest ? ` Laptops that fit your answers start at ${money(cheapest.price)}.` : ""}`;
  $("live-text").innerHTML = n ? `<b>${n}</b> of ${dotLaptops.length} laptops ${n === 1 ? "fits" : "fit"} so far` : cheapest ? `Nothing fits at this budget. You need at least <b>${money(cheapest.price)}</b>` : "Nothing in our list fits all of this. We'll show the closest ones.";
  const done = [a.uses.length, a.carry, a.size, a.years, a.brand.length || readOwn(a.own).heard.length, a.budget];
  $("live-laptop").querySelectorAll(".keys, .pad").forEach((part, i) => part.classList.toggle("on", Boolean(done[i])));
}

function readSheet() {
  const data = new FormData(sheet);
  const own = String(data.get("own")).trim();
  const { ram, ssd, gpu, cpu, wanted, ask, hdd, brands: typed } = readOwn(own);
  const brand = data.getAll("brand");
  return {
    country: data.get("place"), uses: data.getAll("uses"), budget: digits(data.get("budget")),
    carry: data.get("carry"), size: data.get("size"), years: data.get("years"), brand, own, ram, ssd, gpu, cpu, wanted, ask, hdd, brands: [...new Set([...brand, ...typed])],
  };
}

function fillSheet(answers) {
  sheet.reset();
  usePlace(answers?.country ?? "IN", answers?.budget);
  if (answers) {
    sheet.querySelectorAll("[type=checkbox], [type=radio]").forEach((input) => {
      input.checked = [].concat(answers[input.name]).includes(input.value);
    });
    $("own").value = answers.own;
  }
  showHeard();
  setErrors({});
  showLive();
}

function setErrors(errors) {
  sheet.querySelectorAll(".error").forEach((p) => { p.textContent = errors[p.closest(".q").id.slice(2)] ?? ""; });
}

function check(answers) {
  const errors = {};
  const cheapest = Math.min(...inCountry().map((l) => l.price));
  if (!answers.uses.length) errors.uses = "Pick at least one.";
  for (const name of ["carry", "size", "years"]) if (!answers[name]) errors[name] = "Pick one.";
  if (!answers.budget) errors.budget = "Write your budget.";
  else if (answers.budget < cheapest) errors.budget = `Our cheapest laptop is ${money(cheapest)}.`;
  return errors;
}

$("place").addEventListener("change", (event) => {
  // A budget only makes sense in the money it was written in.
  const before = COUNTRIES[country].currency;
  preparePlace(event.target.value);
  const same = COUNTRIES[event.target.value].currency === before;
  usePlace(event.target.value, same ? digits($("budget").value) : 0);
  showLive();
});
$("budget").addEventListener("input", (event) => setBudget(Math.min(digits(event.target.value), COUNTRIES[country].max * 20)));
$("range").addEventListener("input", (event) => setBudget(Number(event.target.value), false));
$("own").addEventListener("input", () => { showHeard(); showOptions(); });
$("own").addEventListener("focus", showOptions);
$("own").addEventListener("blur", closeOptions);
$("own").addEventListener("keydown", (event) => {
  if (!options.length) return;
  if (event.key === "ArrowDown" || event.key === "ArrowUp") { event.preventDefault(); moveOption(event.key === "ArrowDown" ? 1 : -1); }
  if (event.key === "Escape") closeOptions();
  // Enter takes the marked option, or the first one, and doesn't send the form.
  if (event.key === "Enter") { event.preventDefault(); pickOption(Math.max(active, 0)); }
});
// Keep the typing box focused while an option is being pressed.
$("own-list").addEventListener("mousedown", (event) => event.preventDefault());
$("own-list").addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (item) pickOption([...$("own-list").children].indexOf(item));
});
// A part button opens every choice of that kind, to add after what is already written.
$("ideas").addEventListener("mousedown", (event) => event.preventDefault());
$("ideas").addEventListener("click", (event) => {
  if (event.target.tagName !== "BUTTON") return;
  $("own").focus();
  closeOptions();
  openOptions(allOptions().filter((o) => o.group === event.target.value), $("own").value.length);
});
sheet.addEventListener("input", (event) => {
  showLive();
  const error = event.target.closest(".q")?.querySelector(".error");
  if (error) error.textContent = "";
});

sheet.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = readSheet();
  const errors = check(answers);
  setErrors(errors);
  const first = Object.keys(errors)[0];
  if (first) {
    $(`q-${first}`).scrollIntoView({ block: "center" });
    (first === "budget" ? $("budget") : $(`q-${first}`).querySelector("input")).focus({ preventScroll: true });
    return;
  }
  state.pending = answers;
  save();
  // When nothing fits there is no reason to ask for a sign-in.
  go(!match(answers).picks.length ? "none" : state.signedIn ? openPending() : "signin");
});

function openPending() {
  state.opened = state.pending;
  save();
  return "result";
}

// ---- Page 2: sign in ----

const answerRows = (a) => {
  const rows = [
    ["Use", useNames(a.uses)],
    ["Carry", CARRY[a.carry]],
    ["Screen", SIZE[a.size]],
    ["Time", YEARS[a.years]],
  ];
  if (a.brand?.length) rows.push(["Brand", a.brand.join(" or ")]);
  const heard = readOwn(a.own).heard;
  if (heard.length) rows.push(["You also want", cap(listWords(heard))]);
  rows.push(["Budget", money(a.budget)]);
  if (PLACES[a.country].list !== a.country) rows.unshift(["Buying in", PLACES[a.country].name]);
  return `<dl class="rows">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
};

function drawNone() {
  const { cheapestFit } = match(state.pending);
  $("page-none").innerHTML = `<h1 tabindex="-1">Nothing fits all of this.</h1>
    <p class="lead">${cheapestFit ? `The cheapest laptop that does everything you asked costs ${money(cheapestFit.price)}. Raise your budget or ask for less.` : "No laptop in our list does all of this. Try asking for less."}</p>
    <a class="btn" href="#find">Change my answers</a>`;
}

function drawSignin() {
  const n = match(state.pending).picks.length;
  $("page-signin").innerHTML = `<div class="two">
    <div><h1 tabindex="-1">We found ${n === 1 ? "a laptop" : `${n} laptops`} for you.</h1>
      <p class="lead">Sign in with Google to see which one to buy, and why. It's free.</p>
      <button class="btn" type="button" data-do="signin">Continue with Google</button></div>
    <div class="aside"><h2>Your answers</h2>${answerRows(state.pending)}<a href="#find">Change my answers</a></div>
  </div>`;
}

// ---- Page 3: the picks and why ----

function marks(laptop, a, need) {
  const rows = [];
  const add = (asked, has, result) => rows.push([asked, has, result]);
  const graphics = laptop.gpuName || "Not listed";
  a.uses.forEach((key) => {
    const use = USES[key];
    const game = key === "light" || key === "heavy";
    const wrongSystem = (game && laptop.os !== "windows") || (["photo", "video", "threed"].includes(key) && NO_DESKTOP_APPS[laptop.os]);
    const slow = laptop.cpu < use.cpu;
    add(use.label, wrongSystem ? SYSTEMS[laptop.os] : slow || !use.gpu ? laptop.cpuName : graphics, !wrongSystem && !slow && laptop.gpu >= use.gpu);
  });
  if (need.colour) add("Accurate colours", laptop.colour === null ? "Not listed" : laptop.colour ? "Yes" : "No", laptop.colour === null ? "Check" : laptop.colour);
  add(`${money(a.budget)} budget`, money(laptop.price), laptop.price <= a.budget);
  if (a.carry !== "desk") {
    const limit = a.carry === "daily" ? 1.7 : 2.3;
    add(CARRY[a.carry], laptop.kg === null ? "Weight not listed" : `${laptop.kg} kg`, laptop.kg === null ? "Check" : laptop.kg <= limit);
  }
  add(SIZE[a.size], `${laptop.inch} inch`, a.size === "any" || (a.size === "small" ? laptop.inch <= 14.5 : laptop.inch >= 15));
  const ramOk = (gb) => laptop.ram >= gb || (canAddRam(laptop, { ram: gb }) ? "Can be added" : false);
  if (a.years === "short" && !a.ram && laptop.ram < need.ram) add(`${need.ram} GB RAM for this work`, `${laptop.ram} GB RAM`, ramOk(need.ram));
  if (!a.ssd && shortSsd(laptop, need)) add(`${storage(need.ssd)} storage for this work`, storage(laptop.ssd), false);
  if (a.years === "long") add(YEARS.long, `${laptop.ram} GB RAM`, ramOk(16));
  if (a.ram) add(`${a.ram} GB RAM or more`, `${laptop.ram} GB RAM`, ramOk(a.ram));
  if (a.ssd) add(`${storage(a.ssd)} storage or more`, `${storage(laptop.ssd)}`, !shortSsd(laptop, { ssd: a.ssd }));
  a.wanted?.forEach((w) => add(w.what, laptop[w.field], w.accept.includes(laptop[w.field])));
  a.ask?.forEach((part) => add(part, "Not in our list", "Check"));
  if (a.hdd) add("Hard disk", "SSD, which is faster", false);
  if (a.gpu >= 2 && !a.wanted?.some((w) => w.field === "gpuName")) add("Separate graphics card", graphics, laptop.gpu >= 2);
  if (a.brands.length) add(a.brands.join(" or "), laptop.brand, a.brands.includes(laptop.brand));
  return rows.map(([asked, has, result]) => {
    const word = result === true ? "Yes" : result === false ? "No" : result;
    return `<tr><th scope="row">${asked}</th><td>${esc(has)}</td><td${result === true ? "" : ' class="miss"'}>${word}</td></tr>`;
  }).join("");
}

// One line on how another pick differs from the best one.
function compare(other, best, heavy) {
  const good = [], bad = [];
  if (other.inch - best.inch >= 0.5) good.push(`a bigger ${other.inch} inch screen`);
  if (best.inch - other.inch >= 0.5) good.push(`a smaller ${other.inch} inch screen`);
  if (other.cpu !== best.cpu) (other.cpu > best.cpu ? good : bad).push(`a ${other.cpu > best.cpu ? "faster" : "slower"} processor`);
  if (other.gpu !== best.gpu) (other.gpu > best.gpu ? good : bad).push(`${other.gpu > best.gpu ? "stronger" : "weaker"} graphics`);
  if (other.ram !== best.ram) (other.ram > best.ram ? good : bad).push(`${other.ram > best.ram ? "more" : "less"} RAM (${other.ram} GB)`);
  if (Math.abs(other.ssd - best.ssd) > 50) (other.ssd > best.ssd ? good : bad).push(`${other.ssd > best.ssd ? "more" : "less"} storage (${storage(other.ssd)})`);
  if (!heavy && other.kg !== null && best.kg !== null && Math.abs(other.kg - best.kg) >= 0.1) (other.kg < best.kg ? good : bad).push(`${other.kg < best.kg ? "less" : "more"} weight (${other.kg} kg)`);
  const gap = other.price - best.price;
  const cost = gap ? `${money(Math.abs(gap))} ${gap > 0 ? "more" : "less"} than the first one` : "Same price as the first one";
  if (!good.length && !bad.length) return `${cost}, and close to it in every way.`;
  return `${cost}. It has ${listWords(good.length ? good : bad)}${good.length && bad.length ? `, but ${listWords(bad)}` : ""}.`;
}

const consOf = ({ over, gaps, trade }) => [...(over ? [`${money(over)} over your budget`] : []), ...gaps, ...trade];

function drawResult() {
  const a = state.opened;
  const { need, picks, cheapestFit } = match(a);
  const [best, ...others] = picks;
  const { laptop } = best;
  const cons = consOf(best);
  const compromise = best.gaps.length > 0 || best.over > 0;
  const left = a.budget - laptop.price;
  $("page-result").innerHTML = `
    <section class="band"><div class="wrap hero-grid"><div>
      <p class="kicker">${compromise ? "Nothing fits fully. This comes closest" : "Buy this one"}</p>
      <h1 tabindex="-1">${esc(laptop.name)}</h1>
      <p class="price">${laptop.from ? "About " : ""}${money(laptop.price)}. ${left > 0 ? `That's ${money(left)} under your budget.` : left < 0 ? `That's ${money(-left)} over your budget.` : "That's exactly your budget."}</p>
      <div class="actions"><button class="btn" type="button" data-pick="0">See full details</button><a href="#find">Change my answers</a></div>
    </div>${laptopArt(`<b>${laptop.inch} inch</b><span>${laptop.ram} GB RAM</span><span>${storage(laptop.ssd)} storage</span>${laptop.kg === null ? "" : `<span>${laptop.kg} kg</span>`}`)}</div></section>

    <div class="wrap body">
      ${borrowed(a.country) ? `<p class="note">${borrowed(a.country)}</p>` : ""}
      ${compromise && cheapestFit ? `<p class="note">The cheapest laptop that does everything you asked is the ${esc(cheapestFit.name)}, at ${money(cheapestFit.price)}.</p>` : ""}
      <section><h2>Why we chose it</h2>
        <table class="marks"><thead><tr><th scope="col">You asked</th><th scope="col">It has</th><th scope="col">Match</th></tr></thead>
        <tbody>${marks(laptop, a, need)}</tbody></table></section>
      ${strength(laptop, need)}
      ${cons.length ? `<section><h2>Know this before you buy</h2><ul class="list">${cons.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>` : ""}
      ${others.length ? `<section><h2>${others.length === 1 ? "One more choice" : "Two more choices"}</h2><div class="others">
        ${others.map((p, i) => `<article class="other"><h3>${esc(p.laptop.name)}</h3><p class="cost">${p.laptop.from ? "About " : ""}${money(p.laptop.price)}</p>
          <p>${esc([compare(p.laptop, laptop, consOf(p).some((c) => c.includes("is heavy"))), ...consOf(p).map((c) => `${c}.`)].join(" "))}</p>
          <button class="btn plain small" type="button" data-pick="${i + 1}" aria-label="See full details of ${esc(p.laptop.name)}">See full details</button></article>`).join("")}</div></section>` : ""}
    </div>`;
}

// How strong a laptop is, next to what the buyer needs.
function strength(l, need) {
  const step = (sizes, gb) => sizes.filter((s) => gb >= s * 0.95).length;
  const bars = [
    ["Processor", CPU_NAMES[l.cpu], 4, l.cpu, need.cpu],
    ["Graphics", GPU_NAMES[l.gpu], 5, l.gpu + 1, need.gpu + 1],
    ["RAM", `${l.ram} GB`, 4, step([8, 16, 32, 64], l.ram), step([8, 16, 32, 64], need.ram)],
    ["Storage", storage(l.ssd), 4, step([256, 512, 1024, 2048], l.ssd), step([256, 512, 1024, 2048], need.ssd)],
  ];
  return `<section><h2>How strong it is</h2>
    <p class="key"><span><i class="need"></i>What you need</span><span><i class="extra"></i>Extra</span>${bars.some(([, , , has, want]) => has < want) ? '<span><i class="short"></i>Missing</span>' : ""}</p>
    <dl class="bars">${bars.map(([name, value, total, has, want]) => `<div><dt>${name}</dt><dd>${esc(cap(value))}
      <span class="bar" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<i class="${i < Math.min(has, want) ? "need" : i < has ? "extra" : i < want ? "short" : ""}" style="--d:${i}"></i>`).join("")}</span></dd></div>`).join("")}</dl></section>`;
}

// ---- Page 4: one laptop in full ----

const SYSTEMS = { mac: "macOS", chrome: "ChromeOS", arm: "Windows on Arm", linux: "Linux", windows: "Windows" };

function drawDetails(index) {
  const pick = match(state.opened).picks[index];
  if (!pick) return go("result");
  const l = pick.laptop;
  const twins = l.model ? LAPTOPS.filter((o) => o.country === l.country && o.model === l.model && o.name === l.name && (o.code !== l.code || o.ram !== l.ram || o.ssd !== l.ssd)) : [];
  const spec = (o) => `${o.ram} GB RAM and ${storage(o.ssd)} storage`;
  const rows = [
    ["Processor", l.cpuName, `${cap(CPU_NAMES[l.cpu])}`],
    ["Graphics", l.gpuName, cap(GPU_NAMES[l.gpu])],
    ["RAM", `${l.ram} GB`, l.upgradable ? "You can add more later" : ""],
    ["Storage", `${storage(l.ssd)} SSD`, ""],
    ["Screen", `${l.inch} inch`, [l.lowRes ? "Low resolution, 1366 x 768" : "", l.colour === true ? "Accurate colours" : l.colour === false ? "Weak colours" : ""].filter(Boolean).join(". ")],
    ["Weight", l.kg === null ? "Not listed" : `${l.kg} kg`, ""],
    ["System", SYSTEMS[l.os], ""],
    ["Brand", l.brand, ""],
  ];
  const code = l.code || l.model;
  $("page-details").innerHTML = `
    <section class="band"><div class="wrap hero-grid"><div>
      <a href="#result">Back to my result</a>
      <h1 tabindex="-1" style="margin-top:1rem">${esc(l.name)}</h1>
      <p class="price">${l.from ? "About " : ""}${money(l.price)}</p>${l.from ? `<p>Worked out from the price in ${withThe(COUNTRIES[l.from].name)}. Tax and local prices may differ.</p>` : ""}</div>
      <div class="code"><p>${/Edition$/.test(l.model) ? "Version" : l.model ? "Model number" : "Product code"}</p><p class="big">${esc(l.model || code)}</p>${l.model && l.code && l.code !== l.model ? `<p>Full code: <b>${esc(l.code)}</b></p>` : ""}
        <button class="btn small" type="button" data-copy="${esc([l.name, l.model, l.code].filter((x, i, all) => x && all.indexOf(x) === i).join(", "))}">Copy</button></div>
    </div></section>
    <div class="wrap body">
      ${borrowed(state.opened.country) ? `<p class="note">${borrowed(state.opened.country)}</p>` : ""}
      ${twins.length ? `<p class="note">This model number is also sold with ${esc([...new Set(twins.map(spec))].filter((s) => s !== spec(l)).join(", or ") || "small differences")}. ${l.code ? "Match the full code in the shop" : "Check the RAM and storage in the shop"}.</p>` : ""}
      ${strength(l, match(state.opened).need)}
      <section><h2>All specs</h2><dl class="rows">${rows.map(([k, v, note]) => `<div><dt>${k}</dt><dd>${esc(v)}${note ? `<small>${esc(note)}</small>` : ""}</dd></div>`).join("")}</dl></section>
      <section><h2>Ask the shop</h2>${state.opened.ask?.length ? `<p><b>You wanted ${esc(listWords(state.opened.ask))}.</b> Ask if this laptop has it, or if it can be added.</p>` : ""}<p>We don't have battery life, ports or warranty for this laptop. Check them before you buy.</p>
        <div class="actions"><button class="btn" type="button" data-do="print">Print or save this page</button><a href="#result">Back to my result</a></div></section>
    </div>`;
}

// ---- Moving between pages ----

function go(page) {
  if (location.hash === `#${page}`) show(); else location.hash = page;
}

function show(moveFocus = true) {
  const [name, index] = (location.hash.slice(1) || "home").split("-");
  let page = ["none", "signin", "result", "details"].includes(name) ? name : "home";
  if ((page === "result" || page === "details") && !(state.signedIn && state.opened)) page = "home";
  if ((page === "none" || page === "signin") && !state.pending) page = "home";
  if (page === "signin" && state.signedIn) page = state.opened ? "result" : "home";

  // Prices show in the currency of the answers being looked at.
  if (page === "result" || page === "details") country = state.opened.country;
  else if (page !== "home") country = state.pending.country;
  preparePlace(country);

  const wasHidden = $(`page-${page}`).hidden;
  // Moving around the home page must not undo answers that aren't sent yet.
  if (page === "home" && (wasHidden || !moveFocus)) fillSheet(state.pending);
  if (page === "none") drawNone();
  if (page === "signin") drawSignin();
  if (page === "result") drawResult();
  if (page === "details") drawDetails(Number(index) || 0);
  document.querySelectorAll(".view").forEach((view) => { view.hidden = view.id !== `page-${page}`; });

  const section = page === "home" && (name === "find" || name === "how") ? $(name) : null;
  if (section) section.scrollIntoView();
  else if (moveFocus) {
    window.scrollTo(0, 0);
    $(`page-${page}`).querySelector("h1").focus({ preventScroll: true });
  }
}

document.querySelector("main").addEventListener("click", async (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.pick) go(`details-${button.dataset.pick}`);
  if (button.dataset.do === "print") window.print();
  if (button.dataset.do === "signin") { state.signedIn = true; save(); go(openPending()); }
  if (button.dataset.copy) {
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = "Copied"; }
    catch { button.textContent = "Couldn't copy"; }
  }
});
$("reset").addEventListener("click", () => { state = fresh(); save(); fillSheet(null); go("home"); });
// Clicking a link to the section you're already at should still scroll there.
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && link.hash === location.hash) { event.preventDefault(); show(); }
});
window.addEventListener("hashchange", () => show());

// The examples in the banner are real searches, so they always agree with the list.
const EXAMPLES = [
  { label: "Coding and light games", uses: ["code", "light"], budget: 75000, carry: "daily", years: "long" },
  { label: "Heavy games", uses: ["heavy"], budget: 160000, carry: "sometimes", years: "long" },
  { label: "Study and office work", uses: ["study"], budget: 45000, carry: "sometimes", years: "short" },
];
$("examples").innerHTML = EXAMPLES.map((x, i) => `<button type="button" value="${i}">${x.label}</button>`).join("");

function showExample(index) {
  const x = EXAMPLES[index];
  const l = match({ country: "IN", size: "any", ram: 0, ssd: 0, gpu: 0, brands: [], ...x }).picks[0].laptop;
  // Drawing it again replays the lights.
  $("hero-laptop").innerHTML = laptopArt(`<span>${x.label}, up to ${inOwnMoney({ country: "IN", price: x.budget })}</span><b>${esc(l.name)}</b><span class="cost">${inOwnMoney(l)}</span><span>${esc(l.gpuName)}, ${l.ram} GB RAM, ${l.kg} kg</span>`);
  document.querySelectorAll("#examples button").forEach((b, i) => b.setAttribute("aria-pressed", i === index));
}
$("examples").addEventListener("click", (event) => { if (event.target.value) showExample(Number(event.target.value)); });
showExample(0);
$("checked").textContent = PRICES_CHECKED;
$("rates-checked").textContent = RATES_CHECKED;

show(false);
