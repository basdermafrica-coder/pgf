const STRAPI_BASE_URL = "http://localhost:1337";
const STRAPI_API_TOKEN = "";

const defaultContent = {
  heroTag: "Community-led development in Northern Kenya",
  heroTitle: "Empowering Indigenous Pastoralist Communities",
  heroLead: "Pastoralist Goals Foundation (PGF) builds local capacity in education, climate resilience, land rights, and livelihoods while preserving indigenous culture.",
  aboutText: "Founded in 2014, PGF is a grassroots community development organization supporting pastoralist families through locally defined, sustainable solutions.",
  visionText: "A just and resilient future where indigenous pastoralist communities shape and achieve their own development goals.",
  missionText: "To strengthen self-determination, protect rights, and expand access to opportunities through partnerships rooted in dignity and equity.",
  values: ["People-first leadership", "Shared power", "Cultural dignity", "Long-term sustainability"],
  stats: [{ k: "Since", v: "2014" }, { k: "Focus Region", v: "Northern Kenya" }, { k: "Primary Themes", v: "Education, Climate, Rights" }],
  programs: [], stories: [],
  sdgs: ["SDG 4: Quality Education", "SDG 5: Gender Equality", "SDG 13: Climate Action", "SDG 15: Life on Land", "SDG 16: Peace, Justice & Strong Institutions"],
  contact: { org: "Pastoralist Goals Foundation", address: "P.O. Box 1899 - 10400, Nanyuki", office: "Fahari House, 1st Floor, Nanyuki", phone: "+254 0701463863", email: "info@pastoralistgoals.org" }
};

async function apiGet(path) {
  const headers = STRAPI_API_TOKEN ? { Authorization: `Bearer ${STRAPI_API_TOKEN}` } : {};
  const res = await fetch(`${STRAPI_BASE_URL}/api/${path}`, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadContent() {
  const content = structuredClone(defaultContent);
  try {
    const [site, values, stats, programs, stories, sdgs, contact] = await Promise.all([
      apiGet("site"), apiGet("values"), apiGet("stats"), apiGet("programs"), apiGet("stories"), apiGet("sdgs"), apiGet("contact")
    ]);
    Object.assign(content, site.data || {});
    content.values = (values.data || []).map(i => i.label).filter(Boolean);
    content.stats = (stats.data || []).map(i => ({ k: i.key, v: i.value })).filter(i => i.k || i.v);
    content.programs = (programs.data || []).map(i => ({ title: i.title, text: i.text }));
    content.stories = (stories.data || []).map(i => ({ title: i.title, text: i.text }));
    content.sdgs = (sdgs.data || []).map(i => i.label).filter(Boolean);
    content.contact = contact.data || content.contact;
  } catch (err) {
    console.warn("Using default content because Strapi is unavailable:", err.message);
  }
  return content;
}

function fill(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value || "";
}

function renderCards(id, items) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = items.map(p => `<article class="card"><h3>${p.title || ""}</h3><p>${p.text || ""}</p></article>`).join("");
}

async function init() {
  const content = await loadContent();
  fill("heroTag", content.heroTag);
  fill("heroTitle", content.heroTitle);
  fill("heroLead", content.heroLead);
  fill("aboutText", content.aboutText);
  fill("visionText", content.visionText);
  fill("missionText", content.missionText);
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("valuesList").innerHTML = content.values.map(v => `<li>${v}</li>`).join("");
  document.getElementById("stats").innerHTML = content.stats.map(s => `<div class="stat"><strong>${s.k}:</strong> ${s.v}</div>`).join("");
  renderCards("programGrid", content.programs);
  renderCards("storiesGrid", content.stories);
  document.getElementById("sdgList").innerHTML = content.sdgs.map(s => `<span>${s}</span>`).join("");
  document.getElementById("contactDetails").innerHTML = `<p><strong>${content.contact.org}</strong></p><p>${content.contact.address}</p><p>${content.contact.office}</p><p>${content.contact.phone}</p><p><a href="mailto:${content.contact.email}">${content.contact.email}</a></p>`;

  document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("menu" ).classList.toggle("open"));
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    document.getElementById("formMsg").textContent = `Thank you, ${f.get("name")}! We have received your message about "${f.get("subject")}".`;
    e.target.reset();
  });
}

init();
