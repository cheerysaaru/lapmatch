// Every country a buyer can pick. laptops.js has shop prices for only some of them (COUNTRIES);
// each of the others borrows one of those lists, with prices changed to its own money, and the page says so. When a country gets its own
// list in laptops.js, remove its code here.

const BORROWS = {
  IN: "AF BD BT LK MV NP PK",
  SG: "BN CN HK ID JP KH KP KR LA MM MN MO PH TH TL TW VN",
  AU: "FJ KI NR NZ PG SB TO TV VU WS",
  US: "AE AG AR BB BH BO BR BS BZ CL CO CR CU DM DO EC FM GD GT GY HN HT IL IQ IR JM JO KN KW LB LC MH MX NI OM PA PE PR PS PW PY QA SA SR SV SY TT UY VC VE YE",
  GB: "BW EG ER ET GH GM KE LR LS LY MU MW MZ NA NG RW SC SD SL SO SS SZ TZ UG ZA ZM ZW",
  FR: "BE BF BI BJ CD CF CG CI CM CV DJ DZ GA GN GW KM LU MA MC MG ML MR NE SN ST TD TG TN",
  ES: "AD AO GQ PT",
  IT: "AL MT SM VA",
  IE: "CY GR IS",
  DE: "AM AT AZ BA BG BY CH CZ DK EE FI GE HR HU KG KZ LI LT LV MD ME MK NO RO RS RU SE SI SK TJ TM TR UA UZ XK",
};

const SHORT_NAMES = { CD: "DR Congo", CG: "Republic of the Congo", HK: "Hong Kong", MM: "Myanmar", MO: "Macao", PS: "Palestine" };

const regionName = new Intl.DisplayNames(["en"], { type: "region" });

// PLACES.NP is { name: "Nepal", list: "IN" }: Nepal is shown India's laptops, priced in Nepalese rupees.
const PLACES = {};
for (const code in COUNTRIES) PLACES[code] = { name: COUNTRIES[code].name, list: code };
for (const [list, codes] of Object.entries(BORROWS)) {
  for (const code of codes.split(" ")) PLACES[code] = { name: SHORT_NAMES[code] ?? regionName.of(code), list };
}

const withThe = (name) => (/^(United|Netherlands|Republic|DR |Central African|Dominican Rep|Bahamas|Philippines|Maldives|Gambia|Comoros|Marshall|Solomon)/.test(name) ? "the " : "") + name;

const currencyOf = {};
for (const [currency, codes] of Object.entries(CURRENCIES)) for (const code of codes.split(" ")) currencyOf[code] = currency;

// Three figures are enough for a converted price: 98,734 becomes 98,700.
const roundTo = (n, figures, how = Math.round) => {
  const unit = 10 ** (Math.floor(Math.log10(n)) + 1 - figures);
  return Math.round(how(n / unit) * unit);
};

// Brands we have few or no shop prices for in a country are filled in from the country where we have the most of them,
// with the price changed to local money. Those laptops carry `from`, and the page says where the price comes from.
const ENOUGH = 10;
const SHOP_LAPTOPS = [...LAPTOPS];
const prepared = new Set();

function addBrandsFromAbroad(place) {
  const sameLaptop = (l) => [l.name, l.model, l.cpuName, l.gpuName, l.ram, l.ssd].join("|");
  const here = LAPTOPS.filter((l) => l.country === place);
  const have = new Set(here.map(sameLaptop));
  for (const brand of new Set(SHOP_LAPTOPS.map((l) => l.brand))) {
    const own = here.filter((l) => l.brand === brand).length;
    if (own >= ENOUGH) continue;
    const counts = {};
    for (const l of SHOP_LAPTOPS) if (l.brand === brand) counts[l.country] = (counts[l.country] ?? 0) + 1;
    const from = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const rate = PER_DOLLAR[COUNTRIES[place].currency] / PER_DOLLAR[COUNTRIES[from].currency];
    if (from === place || from === PLACES[place].list || own * 3 >= counts[from]) continue;
    LAPTOPS.push(...SHOP_LAPTOPS.filter((l) => l.country === from && l.brand === brand && !have.has(sameLaptop(l)))
      .map((l) => ({ ...l, country: place, from, price: rate === 1 ? l.price : roundTo(l.price * rate, 3) })));
  }
}

function preparePlace(place) {
  if (prepared.has(place)) return;
  prepared.add(place);
  if (!COUNTRIES[place]) borrowList(place);
  addBrandsFromAbroad(place);
}

// Gives a borrowing country its own entry in COUNTRIES and LAPTOPS.
function borrowList(place) {
  const from = COUNTRIES[PLACES[place].list];
  const currency = currencyOf[place];
  const same = currency === from.currency;
  const rate = PER_DOLLAR[currency] / PER_DOLLAR[from.currency];
  const step = same ? from.step : roundTo(from.step * rate, 1);
  const toStep = (n) => Math.round((n * rate) / step) * step;
  COUNTRIES[place] = {
    name: PLACES[place].name, currency,
    // Nepal, Bangladesh, Pakistan and Bhutan group digits the Indian way: 1,20,000.
    locale: ["NP", "BD", "PK", "BT"].includes(place) ? "en-IN" : `en-${place}`,
    min: Math.max(step, Math.floor((from.min * rate) / step) * step), max: toStep(from.max), step, start: toStep(from.start),
  };
  LAPTOPS.push(...SHOP_LAPTOPS.filter((l) => l.country === PLACES[place].list)
    .map((l) => ({ ...l, country: place, price: same ? l.price : roundTo(l.price * rate, 3) })));
}
