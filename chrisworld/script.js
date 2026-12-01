// ====== CONTACT SETTINGS ======
const WHATSAPP_NUMBER = "5555996689852";       // (55) 99668-9852 with Brazil code 55
const CONTACT_EMAIL = "christech.sm@gmail.com";
// ==============================

const COUNTRIES = [
  { name: "Angola", flag: "🇦🇴", hello: "Olá! Bem-vindo ao Brasil — you already have a head start!" },
  { name: "Argentina", flag: "🇦🇷", hello: "¡Hola! Spanish speakers learn Portuguese fast — vamos!" },
  { name: "Bolivia", flag: "🇧🇴", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Brazil", flag: "🇧🇷", hello: "Olá! Bora aprender inglês, espanhol ou francês?" },
  { name: "Cameroon", flag: "🇨🇲", hello: "Bonjour! Welcome to Brazil." },
  { name: "Cape Verde", flag: "🇨🇻", hello: "Olá! Let's polish your Brazilian accent." },
  { name: "Chile", flag: "🇨🇱", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "China", flag: "🇨🇳", hello: "你好! Welcome to Brazil." },
  { name: "Colombia", flag: "🇨🇴", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "Congo (DRC)", flag: "🇨🇩", hello: "Bonjour! Mbote! Welcome to Brazil." },
  { name: "Ecuador", flag: "🇪🇨", hello: "¡Hola! Bienvenido a Brasil." },
  { name: "France", flag: "🇫🇷", hello: "Bonjour! Bienvenue au Brésil." },
  { name: "Germany", flag: "🇩🇪", hello: "Hallo! Willkommen in Brasilien." },
  { name: "Ghana", flag: "🇬🇭", hello: "Akwaaba! Welcome to Brazil." },
  { name: "Guinea-Bissau", flag: "🇬🇼", hello: "Olá! Let's polish your Brazilian accent." },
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
  { name: "Other", flag: "🌍", hello: "Welcome to Brazil! 🇧🇷" }
];

// Languages students can learn
const LEARN = [
  { value: "Portuguese", key: "lg_pt", flag: "🇧🇷" },
  { value: "English", key: "lg_en", flag: "🇬🇧" },
  { value: "Spanish", key: "lg_es", flag: "🇪🇸" },
  { value: "French", key: "lg_fr", flag: "🇫🇷" }
];

// ---------- Site language ----------
let lang = "en";
const t = key => (I18N[key] ? I18N[key][LANGS.indexOf(lang)] : key);

function applyLang(newLang) {
  lang = LANGS.includes(newLang) ? newLang : "en";
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;

  document.querySelectorAll("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-html]").forEach(el => (el.innerHTML = t(el.dataset.i18nHtml)));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-lang]").forEach(b =>
    b.classList.toggle("active", b.dataset.lang === lang)
  );

  // Translate the language options in the learn/teach selects
  document.querySelectorAll(".learn-select option").forEach(o => {
    const l = LEARN.find(x => x.value === o.value);
    o.textContent = l ? `${l.flag} ${t(l.key)}` : t("select");
  });

  // Placeholder option in country selects
  document.getElementById("country").options[0].textContent = t("select_country");
  document.querySelectorAll(".country-select").forEach(s => (s.options[0].textContent = t("select")));

  try { localStorage.setItem("cw_lang", lang); } catch (e) {}
}

document.querySelectorAll("[data-lang]").forEach(b =>
  b.addEventListener("click", () => applyLang(b.dataset.lang))
);

// ---------- Countries ----------
const heroSelect = document.getElementById("country");
const allCountrySelects = [heroSelect, ...document.querySelectorAll(".country-select")];
const greeting = document.getElementById("greeting");

allCountrySelects.forEach(sel => {
  sel.innerHTML = '<option value=""></option>';
  COUNTRIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name;
    opt.textContent = `${c.flag} ${c.name}`;
    sel.appendChild(opt);
  });
  sel.addEventListener("change", e => setCountry(e.target.value));
});

function setCountry(name) {
  const c = COUNTRIES.find(x => x.name === name);
  greeting.textContent = c ? `${c.flag} ${c.hello}` : "";
  allCountrySelects.forEach(s => (s.value = name));
  // Brazilians don't need Portuguese — suggest English instead
  if (name === "Brazil" && (!learnChoice || learnChoice === "Portuguese")) setLearn("English");
  try { localStorage.setItem("cw_country", name); } catch (e) {}
}

// ---------- Language to learn ----------
let learnChoice = "";
const learnSelects = document.querySelectorAll('.learn-select[name="learn"]');

document.querySelectorAll(".learn-select").forEach(sel => {
  sel.innerHTML = '<option value=""></option>' +
    LEARN.map(l => `<option value="${l.value}"></option>`).join("");
});
learnSelects.forEach(s => s.addEventListener("change", e => setLearn(e.target.value)));
document.querySelectorAll("[data-learn]").forEach(b =>
  b.addEventListener("click", () => setLearn(b.dataset.learn))
);

function setLearn(value) {
  learnChoice = value;
  learnSelects.forEach(s => (s.value = value));
  document.querySelectorAll("[data-learn]").forEach(b =>
    b.classList.toggle("active", b.dataset.learn === value)
  );
  try { localStorage.setItem("cw_learn", value); } catch (e) {}
}

// ---------- Side menu ----------
const drawer = document.getElementById("drawer");
const overlay = document.querySelector(".overlay");
const menuBtn = document.querySelector(".menu-btn");

function openMenu() {
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  menuBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  menuBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}
menuBtn.addEventListener("click", openMenu);
document.querySelector(".close-btn").addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
drawer.querySelectorAll(".drawer-links a").forEach(a => a.addEventListener("click", closeMenu));

// ---------- Contact links ----------
document.querySelectorAll(".phone-link").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll(".email-link").forEach(a => (a.href = `mailto:${CONTACT_EMAIL}`));

// ---------- Forms ----------
const val = (f, name) => (f.elements[name]?.value || "").trim() || "-";

function validate(form) {
  let ok = true;
  form.querySelectorAll("[required]").forEach(el => {
    const empty = !el.value.trim();
    el.classList.toggle("invalid", empty);
    if (empty) ok = false;
  });
  const msg = form.querySelector(".form-msg");
  msg.className = "form-msg" + (ok ? "" : " error");
  msg.textContent = ok ? "" : t("err_required");
  return ok;
}

function sendWhatsApp(text, form) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  const msg = form.querySelector(".form-msg");
  msg.className = "form-msg ok";
  msg.textContent = t("ok_wa");
}

function onSubmit(id, buildText) {
  const form = document.getElementById(id);
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (validate(form)) sendWhatsApp(buildText(form), form);
  });
}

onSubmit("enrollForm", f =>
`Olá ChrisWorld! I want to join the 2-Day Plan (R$ 50 – Monday & Saturday, UFSM).
Language to learn: ${val(f, "learn")}
Name: ${val(f, "name")}
Country: ${val(f, "country")}
Contact: ${val(f, "contact")}
Level: ${val(f, "level")}
Start: ${val(f, "start")}`);

onSubmit("teachForm", f =>
`Olá ChrisWorld! I'd like to apply to be a teacher.
Name: ${val(f, "name")}
Contact: ${val(f, "contact")}
Wants to teach: ${val(f, "teachLang")}
City: ${val(f, "city")}
Languages: ${val(f, "languages")}
Experience: ${val(f, "experience")}`);

onSubmit("reportForm", f =>
`⚠️ ChrisWorld – PROBLEM REPORT
About: ${val(f, "type")}
What happened: ${val(f, "details")}
Contact: ${val(f, "contact")}`);

const contactForm = document.getElementById("contactForm");
const contactText = f =>
`Olá ChrisWorld!
Name: ${val(f, "name")}
Country: ${val(f, "country")}
Wants to learn: ${val(f, "learn")}
Message: ${val(f, "message")}`;
onSubmit("contactForm", contactText);

document.getElementById("emailBtn").addEventListener("click", () => {
  if (!validate(contactForm)) return;
  const subject = encodeURIComponent("ChrisWorld — Contact");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(contactText(contactForm))}`;
});

// ---------- Start ----------
let startLang = "en";
try {
  startLang = localStorage.getItem("cw_lang") || (navigator.language || "en").slice(0, 2);
} catch (e) {}
applyLang(startLang);

try {
  const savedLearn = localStorage.getItem("cw_learn");
  if (savedLearn) setLearn(savedLearn);
  const savedCountry = localStorage.getItem("cw_country");
  if (savedCountry) setCountry(savedCountry);
} catch (e) {}

document.getElementById("year").textContent = new Date().getFullYear();
