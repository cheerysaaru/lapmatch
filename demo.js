// LapMatch quiz. The laptops live in laptops.js, the matching in match.js.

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
