// Laptop parts a buyer can ask for in "Anything you already want?".
//
// laptops.js knows each laptop's processor and graphics, so those are really matched (accept lists the
// catalogue names that count). It doesn't know RAM type or speed, or who made the SSD, so those are only
// marked "Check" for the buyer to ask the shop. No laptop in the list has a hard disk.
//
// Speeds are the makers' "up to" figures, checked on 30 December 2026. Parts whose speed wasn't
// confirmed are listed without one.

const PARTS = [];
const plain = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

function addPart(group, kind, text, note = "", more = {}) {
  // Reads the part back from typed text. The maker's name can be left out: "i5 1335u", "rtx 4060 8gb".
  const words = plain(text).join(" ")
    .replace(/^(intel|amd|nvidia|qualcomm) (?=core|ultra|ryzen|athlon|celeron|pentium|n\d|rtx|gtx|radeon rx|snapdragon)/, "(?:$1 )?")
    .replace(/core (?=i\d|ultra)/, "(?:core )?")
    .replace(/ (ssd|ram)$/, more.model ? "( $1)?" : " $1")
    .replace(/rtx (?=[45]0[5-9]0)/, "(?:rtx )?")
    .replace(/ /g, "[\\s,+-]*?");
  PARTS.push({ group, kind, text, note, words: plain(`${text} ${note} ${group} ${more.also ?? ""}`), ...more, read: more.read ?? new RegExp(`\\b${words}${more.after ?? ""}\\b`, "g") });
}

// ---- Processors: families, then every exact one in the catalogue ----

const cpuNames = [...new Set(LAPTOPS.map((l) => l.cpuName))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
[
  ["Intel Core i3", /Core i3/], ["Intel Core i5", /Core i5/], ["Intel Core i7", /Core i7/], ["Intel Core i9", /Core i9/],
  ["Intel Core 3", /Core 3 /], ["Intel Core 5", /Core 5 /], ["Intel Core 7", /Core 7 /], ["Intel Core 9", /Core 9 /],
  ["Intel Core Ultra 5", /Ultra 5 /], ["Intel Core Ultra 7", /Ultra X?7 /], ["Intel Core Ultra 9", /Ultra X?9 /],
  ["Intel Celeron", /Celeron/], ["Intel Pentium", /Pentium/],
  ["AMD Ryzen 3", /Ryzen 3 /], ["AMD Ryzen 5", /Ryzen (AI )?5 /], ["AMD Ryzen 7", /Ryzen (AI )?7 /], ["AMD Ryzen 9", /Ryzen (AI )?9 /],
  ["AMD Ryzen AI 5", /Ryzen AI 5 /], ["AMD Ryzen AI 7", /Ryzen AI 7 /], ["AMD Ryzen AI 9", /Ryzen AI 9 /],
  ["AMD Ryzen AI Max", /Ryzen AI Max/], ["Qualcomm Snapdragon X", /Snapdragon X/], ["MediaTek Kompanio", /Kompanio/],
].forEach(([text, pattern]) => addPart("processor", "cpu", text, "", { accept: cpuNames.filter((n) => pattern.test(n)), also: "cpu" }));
cpuNames.filter((name) => !PARTS.some((p) => p.text === name)).forEach((name) => addPart("processor", "cpu", name, "", { accept: cpuNames.filter((n) => n === name || n.startsWith(`${name} `)), also: "cpu" }));

// ---- Graphics ----

const gpuNames = [...new Set(LAPTOPS.map((l) => l.gpuName))];
[
  ["RTX 5090", 24, 7], ["RTX 5080", 16, 7], ["RTX 5070 Ti", 12, 7], ["RTX 5070", 8, 7], ["RTX 5060", 8, 7], ["RTX 5050", 8, 7],
  ["RTX 4090", 16, 6], ["RTX 4080", 12, 6], ["RTX 4070", 8, 6], ["RTX 4060", 8, 6], ["RTX 4050", 6, 6],
  ["RTX 3080 Ti"], ["RTX 3080"], ["RTX 3070 Ti"], ["RTX 3070"], ["RTX 3060"], ["RTX 3050 Ti"], ["RTX 3050"], ["RTX 2050"], ["GTX 1650"],
].forEach(([name, memory, type]) => addPart("graphics", "gpu", `NVIDIA ${name}`, memory ? `${memory} GB GDDR${type}` : "", {
  accept: gpuNames.filter((n) => new RegExp(`${name}(?! Ti)`).test(n)),
  level: Math.max(2, rate(GPU_RULES, name)), also: `gpu geforce card nvidia ${name.replace(/ /g, "")}`,
  // "8gb" after the name is the card's own memory, unless they go on to say RAM.
  after: "(?:\\s*(?:4|6|8|12|16|24)\\s*gb(?!\\s*(?:l?p?ddr|ram|memory|ssd|storage)))?",
}));
// Workstation cards for CAD and 3D, as the makers name them.
[...new Set(gpuNames.filter((n) => /RTX (PRO|\d+ Ada)/.test(n)).map((n) => n.replace(/ \d+GB$/, "")))].sort().forEach((name) => addPart("graphics", "gpu", name, "For CAD and 3D work", {
  accept: gpuNames.filter((n) => n === name || n.startsWith(`${name} `)), level: rate(GPU_RULES, name), also: "gpu card workstation",
}));
["RX 7700S", "RX 7600S", "RX 6600M", "RX 6500M"].forEach((name) => addPart("graphics", "gpu", `AMD Radeon ${name}`, "", { accept: [], level: 2, also: "gpu card" }));
[
  ["Intel Arc graphics", /Intel Arc/], ["Intel Iris Xe graphics", /Iris Xe/], ["Intel UHD graphics", /UHD/], ["AMD Radeon built-in graphics", /AMD Radeon/],
].forEach(([text, pattern]) => addPart("graphics", "gpu", text, "Built into the processor", { accept: gpuNames.filter((n) => pattern.test(n)), level: 0, also: "gpu integrated" }));

// ---- RAM made for laptops ----

[
  ["DDR4", [2400, 2666, 3200], "Separate stick (SO-DIMM)"],
  ["DDR5", [4800, 5600, 6400], "Separate stick (SO-DIMM)"],
  ["LPDDR5", [6400], "Fixed inside, can't be changed"],
  ["LPDDR5X", [7467, 7500], "Low power"],
].forEach(([type, speeds, note]) => {
  addPart("ram", "ask", `${type} RAM`, note, { model: true, also: "memory" });
  speeds.forEach((mhz) => addPart("ram", "ask", `${type} ${mhz} MHz RAM`, note, { model: true, also: `memory ${mhz}mhz ${mhz}hz hz`,
    read: new RegExp(`\\b${type.toLowerCase()}[\\s-]*(?:ram[\\s-]*)?${mhz}(?:\\s*(?:mhz|hz|mt\\/s))?(?:\\s*ram)?\\b`, "g") }));
});
["Samsung", "SK hynix", "Micron", "Crucial", "Kingston", "Corsair", "ADATA"].forEach((brand) => addPart("ram", "ask", `${brand} RAM`, "RAM brand", { also: "memory" }));

// ---- SSDs ----

addPart("ssd", "ask", "NVMe SSD", "M.2, much faster than SATA", { model: true, also: "storage pcie" });
addPart("ssd", "ask", "SATA SSD", "Older and slower type", { model: true, also: "storage" });
["Samsung", "WD", "SK hynix", "Crucial", "Kingston", "Solidigm", "Micron", "Kioxia", "Seagate", "ADATA", "Lexar", "SanDisk", "Transcend"]
  .forEach((brand) => addPart("ssd", "ask", `${brand} SSD`, "SSD brand", { also: "storage" }));
[
  ["Samsung 9100 PRO", 5, 14800], ["Samsung 990 PRO", 4, 7450], ["Samsung 990 EVO Plus", 4, 7250],
  ["WD Black SN7100", 4, 7250], ["WD Blue SN5000", 4, 5150], ["WD Blue SN580", 4, 4150],
  ["Crucial T705", 5, 14500], ["Crucial T500", 4, 7400], ["Crucial P310", 4, 7100], ["Crucial P3 Plus", 4, 5000], ["Crucial P3", 3, 3500],
  ["Kingston KC3000", 4, 7000], ["Kingston NV3", 4, 6000], ["Kingston A400", 0, 500],
  ["SK hynix Platinum P41", 4, 7000], ["Solidigm P44 Pro", 4, 7000],
].forEach(([name, gen, speed]) => addPart("ssd", "ask", `${name} SSD`, `${gen ? `NVMe, PCIe ${gen}.0` : "SATA"}, up to ${speed.toLocaleString("en")} MB/s`, { model: true, also: `storage gen${gen}` }));

// ---- Hard disks ----

const HDD = "(?:hdd|hard\\s*(?:disk|drive)s?)";
["500 GB", "1 TB", "2 TB"].forEach((size) => addPart("hdd", "hdd", `${size} hard disk`, "2.5 inch laptop size", { also: `drive storage ${size.replace(" ", "")}`, read: null }));
[["Seagate BarraCuda", "5400 RPM"], ["WD Blue", "5400 RPM"], ["Toshiba L200", "5400 RPM"], ["WD Black", "7200 RPM"]]
  .forEach(([name, rpm]) => addPart("hdd", "hdd", `${name} hard disk`, `2.5 inch, ${rpm}`, { also: "drive storage", read: new RegExp(`\\b${name.toLowerCase().replace(" ", "\\s*")}\\s*${HDD}\\b`, "g") }));
addPart("hdd", "hdd", "Hard disk", "", { also: "drive storage", read: new RegExp(`\\b${HDD}\\b`, "g") });

// Longest names first, so "RTX 5070 Ti" isn't read as "RTX 5070".
const PARTS_TO_READ = PARTS.filter((p) => !/^\d.*hard disk$/.test(p.text)).sort((a, b) => b.text.length - a.text.length);
