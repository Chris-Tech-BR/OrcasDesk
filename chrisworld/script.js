// ====== SETTINGS — change these ======
const WHATSAPP_NUMBER = "5555996689852"; // country code + DDD + number, digits only
const CONTACT_EMAIL = "christech.sm@gmail.com";
// =====================================

// Countries with a greeting in a local language
const COUNTRIES = [
  { name: "Angola", flag: "🇦🇴", hello: "Olá! Bem-vindo ao Brasil — you already have a head start!" },
  { name: "Argentina", flag: "🇦🇷", hello: "¡Hola! Spanish speakers learn Portuguese fast — vamos!" },
  { name: "Bolivia", flag: "🇧🇴", hello: "¡Hola! Bienvenido. Let's make Portuguese easy." },
  { name: "Cameroon", flag: "🇨🇲", hello: "Bonjour! Welcome — let's learn Portuguese together." },
  { name: "Cape Verde", flag: "🇨🇻", hello: "Olá! Let's polish your Brazilian accent." },
  { name: "Chile", flag: "🇨🇱", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "China", flag: "🇨🇳", hello: "你好! Welcome to Brazil." },
  { name: "Colombia", flag: "🇨🇴", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Congo (DRC)", flag: "🇨🇩", hello: "Bonjour! Mbote! Welcome to Brazil." },
  { name: "Ecuador", flag: "🇪🇨", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "France", flag: "🇫🇷", hello: "Bonjour! Bienvenue au Brésil." },
  { name: "Germany", flag: "🇩🇪", hello: "Hallo! Willkommen in Brasilien." },
  { name: "Ghana", flag: "🇬🇭", hello: "Akwaaba! Welcome to Brazil." },
  { name: "Guinea-Bissau", flag: "🇬🇼", hello: "Olá! Welcome — let's sound Brazilian." },
  { name: "Haiti", flag: "🇭🇹", hello: "Bonjou! Byenveni nan Brezil." },
  { name: "India", flag: "🇮🇳", hello: "Namaste! Welcome to Brazil." },
  { name: "Italy", flag: "🇮🇹", hello: "Ciao! Benvenuto in Brasile." },
  { name: "Japan", flag: "🇯🇵", hello: "こんにちは! Welcome to Brazil." },
  { name: "Kenya", flag: "🇰🇪", hello: "Jambo! Karibu Brazil." },
  { name: "Mexico", flag: "🇲🇽", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Mozambique", flag: "🇲🇿", hello: "Olá! Let's polish your Brazilian accent." },
  { name: "Nigeria", flag: "🇳🇬", hello: "Ndewo! Ẹ káàbọ̀! Sannu! Welcome to Brazil." },
  { name: "Paraguay", flag: "🇵🇾", hello: "¡Hola! Mba'éichapa! Bienvenido." },
  { name: "Peru", flag: "🇵🇪", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Senegal", flag: "🇸🇳", hello: "Bonjour! Nanga def? Welcome to Brazil." },
  { name: "South Africa", flag: "🇿🇦", hello: "Sawubona! Welcome to Brazil." },
  { name: "South Korea", flag: "🇰🇷", hello: "안녕하세요! Welcome to Brazil." },
  { name: "Spain", flag: "🇪🇸", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Syria", flag: "🇸🇾", hello: "مرحبا! Welcome to Brazil." },
  { name: "United Kingdom", flag: "🇬🇧", hello: "Hello! Welcome to Brazil." },
  { name: "United States", flag: "🇺🇸", hello: "Hello! Welcome to Brazil." },
  { name: "Uruguay", flag: "🇺🇾", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Venezuela", flag: "🇻🇪", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Other", flag: "🌍", hello: "Welcome to Brazil! Tell us where you're from." }
];

// Fill every country <select>
const selects = [
  document.getElementById("country"),
  document.getElementById("enrollCountry"),
  document.getElementById("contactCountry")
];
selects.forEach((sel, i) => {
  if (i > 0) sel.innerHTML = '<option value="">Select…</option>';
  COUNTRIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name;
    opt.textContent = `${c.flag} ${c.name}`;
    sel.appendChild(opt);
  });
});

// Hero country picker: greeting + sync with forms + remember choice
const heroSelect = document.getElementById("country");
const greeting = document.getElementById("greeting");

function setCountry(name) {
  const c = COUNTRIES.find(x => x.name === name);
  greeting.textContent = c ? `${c.flag} ${c.hello}` : "";
  selects.forEach(s => (s.value = name));
  try { localStorage.setItem("cw_country", name); } catch (e) {}
}
selects.forEach(s => s.addEventListener("change", e => setCountry(e.target.value)));

try {
  const saved = localStorage.getItem("cw_country");
  if (saved) setCountry(saved);
} catch (e) {}

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".links");
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// Helpers
function validate(form) {
  let ok = true;
  form.querySelectorAll("[required]").forEach(el => {
    const empty = !el.value.trim();
    el.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  const msg = form.querySelector(".form-msg");
  msg.className = "form-msg " + (ok ? "" : "error");
  msg.textContent = ok ? "" : "Please fill in the required fields.";
  return ok;
}

function openWhatsApp(text, form) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
  const msg = form.querySelector(".form-msg");
  msg.className = "form-msg ok";
  msg.textContent = "Opening WhatsApp… just press send! ✅";
}

const val = (form, name) => (form.elements[name]?.value || "").trim() || "-";

// Enrollment (2-day plan, R$ 50)
document.getElementById("enrollForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (!validate(f)) return;
  openWhatsApp(
`Olá ChrisWorld! I want the 2-Day Plan (R$ 50).
Name: ${val(f, "name")}
Country: ${val(f, "country")}
Contact: ${val(f, "contact")}
Level: ${val(f, "level")}
Preferred days: ${val(f, "days")}`, f);
});

// Teacher application
document.getElementById("teachForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  if (!validate(f)) return;
  openWhatsApp(
`Olá ChrisWorld! I'd like to apply to be a teacher.
Name: ${val(f, "name")}
Contact: ${val(f, "contact")}
City: ${val(f, "city")}
Languages: ${val(f, "languages")}
Experience: ${val(f, "experience")}`, f);
});

// Talk to us
const contactForm = document.getElementById("contactForm");
const contactText = f =>
`Olá ChrisWorld!
Name: ${val(f, "name")}
Country: ${val(f, "country")}
Message: ${val(f, "message")}`;

contactForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!validate(contactForm)) return;
  openWhatsApp(contactText(contactForm), contactForm);
});

document.getElementById("emailBtn").addEventListener("click", () => {
  if (!validate(contactForm)) return;
  const subject = encodeURIComponent("ChrisWorld — question about the 2-day plan");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(contactText(contactForm))}`;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
