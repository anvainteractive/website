/* ANVA Hotels and Resorts - website script */

/* ===================== CONFIG =====================
   Change texts, links and statuses here.
   Allowed status values:
     "operational"  - everything works
     "development"  - in development
     "outage"       - disruption / not working
   ================================================== */
const CONFIG = {
  links: {
    discordMain: "https://discord.gg/P7N8TqtQNx",
    discordSupport: "https://discord.gg/n63znfG5Sd"
  },

  statusUpdated: "December 13, 2026",

  status: [
    { name: "ANVA Kaivara", note: "Island retreat - currently being built", status: "development" },
    { name: "Silverpine Peak Resort", note: "Mountain winter resort - main house update in progress", status: "development" },
    { name: "ANVA Main Discord", note: "Community, announcements and sneak peeks", status: "operational" },
    { name: "ANVA DM for Support Bot", note: "Tickets and help from our team", status: "operational" },
    { name: "ANVA Operations Bot", note: "Shift hosting and Server Managemnt", status: "operational" }
  ],

  /* Opening hours, German time (Europe/Berlin). 0 = Sunday ... 6 = Saturday */
  hours: {
    1: ["09:00", "21:00"],
    2: ["09:00", "21:00"],
    3: ["09:00", "21:00"],
    4: ["09:00", "21:00"],
    5: ["09:00", "22:00"],
    6: ["09:00", "22:00"],
    0: ["09:00", "21:00"]
  },

  resorts: [
    {
      id: "kaivara",
      name: "ANVA Kaivara",
      place: "Private island",
      icon: "i-wave",
      status: "development",
      art: "kaivara",
      short: "An island retreat surrounded by turquoise water, warm light and quiet places to rest.",
      text: "Kaivara is our new island retreat. Arrive over the bridge, walk up to the grand pavilion and let the island slow you down: lagoon views, palm gardens, a spa, a restaurant by the beach and private villas on the cliffs and by the water.",
      features: ["Garden Rooms, Lagoon Suites and Kaivara Suites", "Cliff Villas and Lagoon Villas", "Amber Pass and Kaivara Key", "Spa, beach club and restaurant"]
    },
    {
      id: "silverpine",
      name: "Silverpine Peak Resort",
      place: "Mountain region",
      icon: "i-snow",
      status: "development",
      art: "silverpine",
      short: "A winter resort high in the mountains, with snow-covered pines and warm lodge interiors.",
      text: "Silverpine Peak is our winter resort in the mountains. Snow, pine forests and crisp air outside, a warm and calm lodge inside. The main house is currently getting its big update, together with improved systems.",
      features: ["Mountain and winter setting", "Warm lodge atmosphere", "Main house update in progress", "Updated resort systems"]
    }
  ]
};
/* ================== END OF CONFIG ================== */

const STATUS_INFO = {
  operational: { label: "Operational", icon: "i-check" },
  development: { label: "In development", icon: "i-build" },
  outage: { label: "Disruption", icon: "i-alert" }
};
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

{
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls) => `<svg class="ic ${cls || ""}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const info = (s) => STATUS_INFO[s] || STATUS_INFO.operational;
  const key = (s) => (STATUS_INFO[s] ? s : "operational");
  const pill = (s) => `<span class="pill s-${key(s)}">${icon(info(s).icon)}${info(s).label}</span>`;

  /* Illustrations */
  const ART = {
    kaivara: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="kS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E6D2"/><stop offset=".6" stop-color="#F3CFA6"/><stop offset=".75" stop-color="#EDB27C"/></linearGradient>
      <linearGradient id="kW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7C8A4"/><stop offset=".3" stop-color="#BFD9D2"/><stop offset="1" stop-color="#8FC1BC"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#kS)"/>
      <circle cx="470" cy="300" r="90" fill="#F8D7A8"/><circle cx="470" cy="300" r="64" fill="#F6C285"/>
      <path d="M520 300 Q600 270 690 276 Q750 280 800 292 V300Z" fill="#B48A68"/>
      <path d="M0 300 V268 Q90 236 190 240 Q270 246 340 300Z" fill="#8C6A50"/>
      <g fill="none" stroke="#6B5140" stroke-linecap="round"><path d="M130 285 Q138 230 162 182" stroke-width="6"/><path d="M162 182 Q138 166 106 178M162 182 Q144 150 116 150M162 182 Q172 150 200 142M162 182 Q194 170 218 186M162 182 Q188 194 198 216" stroke-width="5"/></g>
      <rect y="300" width="800" height="150" fill="url(#kW)"/>
      <g stroke="#FFF4E4" stroke-linecap="round"><line x1="410" y1="320" x2="530" y2="320" stroke-width="3" opacity=".9"/><line x1="430" y1="338" x2="510" y2="338" stroke-width="3" opacity=".6"/><line x1="80" y1="360" x2="200" y2="360" stroke-width="2" opacity=".35"/></g>
    </svg>`,
    silverpine: `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="sS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E4A63"/><stop offset=".55" stop-color="#8E8AA6"/><stop offset=".85" stop-color="#E9C3A8"/></linearGradient></defs>
      <rect width="800" height="450" fill="url(#sS)"/>
      <g fill="#FFFFFF" opacity=".8"><circle cx="90" cy="50" r="1.6"/><circle cx="220" cy="90" r="1.2"/><circle cx="380" cy="40" r="1.5"/><circle cx="560" cy="70" r="1.2"/><circle cx="700" cy="35" r="1.6"/><circle cx="640" cy="120" r="1"/></g>
      <path d="M0 290 L140 150 L210 210 L330 90 L440 200 L520 140 L660 260 L740 200 L800 240 V450 H0Z" fill="#6F7891"/>
      <path d="M330 90 L362 122 L348 120 L336 134 L322 118 L306 116Z M140 150 L168 178 L152 176 L140 188 L128 172 L116 174Z M520 140 L548 168 L532 166 L520 176 L508 162 L494 164Z" fill="#F4F1EE"/>
      <path d="M0 330 L120 250 L260 310 L400 230 L560 320 L700 270 L800 310 V450 H0Z" fill="#E9E6EA"/>
      <path d="M0 380 Q200 340 400 366 T800 360 V450 H0Z" fill="#F8F6F4"/>
      <g fill="#33463F">
        <path d="M70 392 L92 340 L114 392Z M78 370 L92 330 L106 370Z"/><path d="M120 400 L146 334 L172 400Z M128 372 L146 322 L164 372Z"/>
        <path d="M640 396 L664 336 L688 396Z M648 368 L664 324 L680 368Z"/><path d="M700 402 L722 350 L744 402Z"/><path d="M590 404 L608 362 L626 404Z"/>
      </g>
      <g><rect x="330" y="350" width="150" height="48" fill="#5A4636"/><path d="M318 352 L405 318 L492 352Z" fill="#3B2E25"/><path d="M318 352 L405 318 L492 352" fill="none" stroke="#F8F6F4" stroke-width="4"/>
      <rect x="346" y="364" width="22" height="18" fill="#F6C285"/><rect x="380" y="364" width="22" height="18" fill="#F6C285"/><rect x="414" y="364" width="22" height="18" fill="#F6C285"/><rect x="448" y="364" width="18" height="18" fill="#F6C285"/></g>
    </svg>`
  };

  /* Links */
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = CONFIG.links[a.dataset.link];
    if (url) a.href = url;
  });

  /* Home resort cards */
  document.getElementById("homeResorts").innerHTML = CONFIG.resorts.map((r) => `
    <article class="rcard">
      <div class="art">${ART[r.art] || ""}</div>
      <div class="body">
        ${pill(r.status)}
        <h3>${esc(r.name)}</h3>
        <div class="meta">${icon("i-pin")}${esc(r.place)}</div>
        <p>${esc(r.short)}</p>
        <a class="more" href="#resorts">Learn more${icon("i-arrow")}</a>
      </div>
    </article>`).join("");

  /* Resorts page */
  document.getElementById("resortList").innerHTML = CONFIG.resorts.map((r) => `
    <article class="rbig" id="resort-${esc(r.id)}">
      <div class="art">${ART[r.art] || ""}</div>
      <div class="body">
        ${pill(r.status)}
        <h2>${esc(r.name)}</h2>
        <div class="meta">${icon(r.icon)}${esc(r.place)}</div>
        <p>${esc(r.text)}</p>
        <ul class="feats">${r.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  /* Status page */
  const list = CONFIG.status;
  const outages = list.filter((s) => s.status === "outage").length;
  const devs = list.filter((s) => s.status === "development").length;
  const overall = document.getElementById("overall");
  if (outages > 0) {
    overall.className = "overall s-outage";
    overall.innerHTML = `${icon("i-alert")}<span>${outages === 1 ? "1 service is" : outages + " services are"} currently experiencing a disruption.</span>`;
  } else {
    overall.className = "overall s-operational";
    overall.innerHTML = `${icon("i-check")}<span>All live services are operational${devs ? `. ${devs} ${devs === 1 ? "project is" : "projects are"} in development.` : "."}</span>`;
  }
  document.getElementById("statusList").innerHTML = list.map((s) => `
    <div class="srow">
      <i class="dot s-${key(s.status)}${s.status === "outage" ? " pulse" : ""}"></i>
      <div class="name"><strong>${esc(s.name)}</strong><span>${esc(s.note || "")}</span></div>
      ${pill(s.status)}
    </div>`).join("");
  document.getElementById("statusUpdated").textContent = `Last updated: ${CONFIG.statusUpdated}`;

  /* Support hours (Europe/Berlin) */
  const toMin = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
  const berlinNow = () => {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day, min: (Number(get("hour")) % 24) * 60 + Number(get("minute")) };
  };
  const renderHours = () => {
    const now = berlinNow();
    const order = [1, 2, 3, 4, 5, 6, 0];
    document.querySelector("#hoursTable tbody").innerHTML = order.map((d) => {
      const h = CONFIG.hours[d];
      return `<tr class="${d === now.day ? "today" : ""}"><td>${DAYS[d]}</td><td>${h ? `${h[0]} - ${h[1]}` : "Closed"}</td></tr>`;
    }).join("");
    const today = CONFIG.hours[now.day];
    const open = today && now.min >= toMin(today[0]) && now.min < toMin(today[1]);
    const el = document.getElementById("openNow");
    el.innerHTML = open
      ? `<i class="dot s-operational"></i>Open now - until ${today[1]}`
      : `<i class="dot s-outage"></i>Closed right now${today && now.min < toMin(today[0]) ? ` - opens today at ${today[0]}` : " - opens tomorrow at " + (CONFIG.hours[(now.day + 1) % 7] || ["--"])[0]}`;
  };
  renderHours();
  setInterval(renderHours, 60000);

  /* Tabs */
  const views = ["home", "resorts", "status", "support"];
  const show = () => {
    const name = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    views.forEach((v) => { document.getElementById("view-" + v).hidden = v !== name; });
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === name));
    window.scrollTo({ top: 0 });
  };
  window.addEventListener("hashchange", show);
  show();

  document.getElementById("copy").textContent = `© ${new Date().getFullYear()} ANVA Hotels and Resorts. Not affiliated with Roblox Corporation.`;
}
