// Waitlist form.
// Set WAITLIST_ENDPOINT to a form service URL (for example Formspree or a
// Google Apps Script web app) to start collecting emails. While it is empty,
// the form only tells visitors the waitlist isn't open yet: nothing is saved.
const WAITLIST_ENDPOINT = "";

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("waitlist-form");
const msg = document.getElementById("form-msg");

function show(text, kind) {
  msg.textContent = text;
  msg.className = "form-msg " + kind;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = form.email.value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    show("Please enter a valid email address.", "error");
    return;
  }

  if (!WAITLIST_ENDPOINT) {
    show("The waitlist opens soon. Please check back in a few days.", "error");
    return;
  }

  try {
    const res = await fetch(WAITLIST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error(res.statusText);
    form.reset();
    show("You're on the list. We'll email you when LapMatch is live.", "ok");
  } catch {
    show("Something went wrong. Please try again.", "error");
  }
});
