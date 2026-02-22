// app.js

// ---------- Chat ----------
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

// ---------- Menu / Help / Toast ----------
const menuBtn = document.getElementById("menuBtn");
const helpBtn = document.getElementById("helpBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenuBtn = document.getElementById("closeMenuBtn");
const backdrop = document.getElementById("backdrop");
const toast = document.getElementById("toast");

// ---------- Assignment ----------
const submitBtn = document.querySelector(".submit-btn");

function getTimeStamp() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

function addMessage(text, who = "other") {
  const msg = document.createElement("div");
  msg.classList.add("msg");
  if (who === "me") msg.classList.add("me");

  // Keep the "bar" style (looks like your mock)
  const bar = document.createElement("div");
  bar.classList.add("bar");

  // Actual message text under the bar
  const content = document.createElement("div");
  content.classList.add("text");
  content.textContent = text;

  const time = document.createElement("span");
  time.classList.add("time");
  time.textContent = getTimeStamp();

  msg.appendChild(bar);
  msg.appendChild(content);
  msg.appendChild(time);

  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send chat message
if (chatForm) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "me");
    chatInput.value = "";
    chatInput.focus();

    // Fake reply
    setTimeout(() => addMessage("Insert random text here...", "other"), 500);
  });
}

// ---------- Menu + Help (WIP) ----------
function openMenu() {
  sideMenu.classList.add("open");
  sideMenu.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
}

function closeMenu() {
  sideMenu.classList.remove("open");
  sideMenu.setAttribute("aria-hidden", "true");
  backdrop.hidden = true;
}

function showToast(message = "Work in progress") {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    toast.hidden = true;
  }, 1400);
}

if (menuBtn) menuBtn.addEventListener("click", openMenu);
if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeMenu);
if (backdrop) backdrop.addEventListener("click", closeMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

if (helpBtn) helpBtn.addEventListener("click", () => showToast("Work in progress"));

// ---------- Assignment Grading ----------
function gradeAssignment() {
  const inputs = document.querySelectorAll(".workspace .ans");
  if (!inputs.length) {
    alert("No assignment found (missing .ans inputs).");
    return;
  }

  let allCorrect = true;
  let answeredAll = true;

  inputs.forEach((inp) => {
    const expected = Number(inp.dataset.answer);
    const raw = inp.value.trim();

    inp.classList.remove("correct", "wrong");

    if (raw === "") {
      answeredAll = false;
      allCorrect = false;
      return;
    }

    const given = Number(raw);
    if (given === expected) {
      inp.classList.add("correct");
    } else {
      inp.classList.add("wrong");
      allCorrect = false;
    }
  });

  if (!answeredAll) {
    alert("Almost there — answer all 5 problems first 🙂");
    return;
  }

  if (allCorrect) {
    alert("Well done — for completing the assignment! 🎉");
  } else {
    alert("Not quite — check the highlighted answers and try again.");
  }
}

if (submitBtn) {
  submitBtn.addEventListener("click", gradeAssignment);
}

// ---------- Seed chat ----------
addMessage("Welcome to the class chat 👋", "other");