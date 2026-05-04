/* ---------- DATA ---------- */

const LAYER_INFO = {
  application: {
    title: "Anwendungssoftware",
    definition:
      "Programme, die direkt vom Anwender für eine konkrete fachliche Aufgabe genutzt werden.",
    purpose:
      "Löst die inhaltliche Aufgabe der Nutzer:in — kaufmännisch, technisch oder kommunikativ. Die Schicht, die du als Nutzer:in normalerweise siehst.",
    subcategories: [
      {
        icon: "💼",
        title: "Betriebswirtschaftliche Software",
        desc:
          "Unterstützt kaufmännische Funktionen im Unternehmen wie Finanz- & Rechnungswesen, Personalwirtschaft oder Materialwirtschaft.",
        examples: [
          "SAP S/4HANA, Oracle NetSuite (ERP)",
          "DATEV, Lexware (Finanz- & Rechnungswesen)",
          "Personio, Workday (Personalwirtschaft / HR)",
          "Salesforce, HubSpot (CRM / Vertrieb)",
        ],
      },
      {
        icon: "⚙️",
        title: "Technische Software",
        desc:
          "Für mathematische Berechnungen, Konstruktion (CAD), statistische Aufgaben und Foto-/Audio-/Video-Bearbeitung.",
        examples: [
          "AutoCAD, SolidWorks, Fusion 360 (CAD)",
          "MATLAB, Mathematica (mathematische Berechnungen)",
          "SPSS, R, Stata (Statistik)",
          "Photoshop, Premiere Pro, Audacity (Bild / Video / Audio)",
        ],
      },
      {
        icon: "🤝",
        title: "Querschnittssysteme",
        desc:
          "Fördern Zusammenarbeit über Abteilungen hinweg — Kommunikation, gemeinsame Dokumente, Wissensmanagement.",
        examples: [
          "Microsoft Office, Google Workspace (Office)",
          "Microsoft Teams, Slack, Zoom (Kommunikation)",
          "Confluence, Notion, SharePoint (Wissen & DMS)",
        ],
      },
    ],
  },
  support: {
    title: "Unterstützungssoftware",
    definition:
      "Werkzeuge, die nicht direkt eine Endnutzer-Aufgabe lösen, sondern Entwicklung, Betrieb und Schutz von Systemen unterstützen.",
    purpose:
      "Dient vor allem IT-Profis und im Hintergrund auch Endnutzern (z. B. beim Schutz vor Schadsoftware). Ergänzt das Betriebssystem um nützliche Dienste.",
    examples: [
      "Compiler & Interpreter (Python, GCC)",
      "Datenbanksysteme (PostgreSQL, MySQL, Oracle DB)",
      "Antivirus & Firewall (Defender, Bitdefender)",
      "Backup- und Komprimierungs-Tools (7-Zip, Veeam)",
      "Editoren & IDEs (VS Code, IntelliJ)",
    ],
  },
  system: {
    title: "Systemsoftware",
    definition:
      "Software, die den Computer betriebsbereit macht und den Zugriff auf Hardware steuert.",
    purpose:
      "Vermittelt zwischen Hardware und allen anderen Programmen. Verwaltet Ressourcen wie CPU, Speicher und Geräte und stellt eine standardisierte Schnittstelle nach oben bereit.",
    examples: [
      "Betriebssystem (Windows, macOS, Linux, Android, iOS)",
      "Gerätetreiber (Drucker, Grafikkarte, WLAN)",
      "Firmware / BIOS / UEFI",
      "Systemdienste (Scheduler, Speicherverwaltung)",
    ],
  },
  hardware: {
    title: "Hardware",
    definition:
      "Die physischen Komponenten, auf denen Software läuft.",
    purpose:
      "Führt Maschinenbefehle aus. Ohne Hardware kann nichts ausgeführt werden, ohne Software macht Hardware nichts Nützliches.",
    examples: [
      "CPU (Prozessor)",
      "RAM (Arbeitsspeicher)",
      "SSD / Festplatte",
      "GPU (Grafikkarte)",
      "Netzwerkkarte, Audio-Chip",
    ],
  },
};

const ACTIONS = {
  word: {
    title: "Datei in Word speichern",
    lead:
      'Du klickst auf „Speichern" – beobachte, wie deine Datei durch alle vier Schichten wandert, bis sie wirklich auf der SSD landet.',
    steps: [
      {
        layer: "application",
        title: "Anwendungssoftware: Word",
        text: "Word verpackt deinen Text, deine Bilder und das Layout in das .docx-Format und übergibt die Datei an das System.",
      },
      {
        layer: "support",
        title: "Unterstützungssoftware: Antivirus",
        text: "Der Echtzeit-Virenscanner prüft die Datei kurz, bevor sie geschrieben wird – im Hintergrund, ohne dass du etwas siehst.",
      },
      {
        layer: "system",
        title: "Systemsoftware: Betriebssystem",
        text: "Das OS nimmt den Schreib-Auftrag entgegen, sucht freie Blöcke im Dateisystem und ruft den passenden SSD-Treiber.",
      },
      {
        layer: "hardware",
        title: "Hardware: SSD",
        text: "Der SSD-Controller schreibt die Bits physisch in die Speicherzellen. Erst hier wird deine Datei wirklich gespeichert.",
      },
    ],
  },
  browser: {
    title: "Webseite im Browser laden",
    lead:
      "Du tippst eine URL und drückst Enter – jede der vier Schichten trägt einen Teil dazu bei, dass am Ende eine Webseite erscheint.",
    steps: [
      {
        layer: "application",
        title: "Anwendungssoftware: Browser",
        text: "Chrome zerlegt die URL, baut eine HTTP-Anfrage und übergibt sie zur Verarbeitung weiter unten.",
      },
      {
        layer: "support",
        title: "Unterstützungssoftware: TLS- & DNS-Bibliotheken",
        text: "Hilfsbibliotheken lösen den Hostnamen in eine IP-Adresse auf und verschlüsseln die Verbindung mit TLS.",
      },
      {
        layer: "system",
        title: "Systemsoftware: Netzwerk-Stack & WLAN-Treiber",
        text: "Das Betriebssystem baut TCP-Pakete, der WLAN-Treiber sendet sie über die Netzwerkkarte raus.",
      },
      {
        layer: "hardware",
        title: "Hardware: Netzwerkkarte",
        text: "Die NIC moduliert die Pakete als Funkwellen oder Kabelpulse zum Router. Die Antwort kommt denselben Weg zurück nach oben.",
      },
    ],
  },
  spotify: {
    title: "Spotify-Song abspielen",
    lead:
      "Ein Klick auf Play – und doch arbeiten alle vier Schichten zusammen, bis aus Bits ein hörbarer Ton im Lautsprecher wird.",
    steps: [
      {
        layer: "application",
        title: "Anwendungssoftware: Spotify",
        text: "Spotify lädt den Song als komprimierten Audio-Stream und reicht die Daten zur Decodierung weiter.",
      },
      {
        layer: "support",
        title: "Unterstützungssoftware: Audio-Codec",
        text: "Eine Codec-Bibliothek (z. B. Opus, AAC) wandelt den komprimierten Stream in rohe Audio-Samples um.",
      },
      {
        layer: "system",
        title: "Systemsoftware: Audio-Subsystem & Treiber",
        text: "Das OS mischt die Samples mit anderen Tönen und übergibt sie über den Audio-Treiber an die Soundkarte.",
      },
      {
        layer: "hardware",
        title: "Hardware: Audio-Chip & Lautsprecher",
        text: "Der DAC verwandelt die Zahlen in eine Spannung, der Lautsprecher daraus Schallwellen, die du hörst.",
      },
    ],
  },
  photoshop: {
    title: "Foto-Filter in Photoshop",
    lead:
      "Du wendest einen Weichzeichner-Filter an. Was sieht aus wie Magie ist eine koordinierte Reise durch die Software-Schichten.",
    steps: [
      {
        layer: "application",
        title: "Anwendungssoftware: Photoshop",
        text: "Photoshop liest dein Bild als Pixelmatrix und beschreibt den Filter als parallel ausführbares Rechenprogramm (Shader).",
      },
      {
        layer: "support",
        title: "Unterstützungssoftware: Grafik-Bibliotheken",
        text: "Bibliotheken wie OpenGL, DirectX oder CUDA übersetzen den Filter in GPU-verständliche Befehle.",
      },
      {
        layer: "system",
        title: "Systemsoftware: GPU-Treiber",
        text: "Der GPU-Treiber übergibt den Auftrag, sorgt für Speicherzuteilung und steuert die Ausführung.",
      },
      {
        layer: "hardware",
        title: "Hardware: GPU",
        text: "Tausende GPU-Kerne berechnen den Filter parallel auf jedem Pixel. Das Ergebnis fließt zurück nach oben.",
      },
    ],
  },
};

const LAYER_ORDER = ["application", "support", "system", "hardware"];

/* ---------- DOM ---------- */

const els = {
  stack: document.getElementById("stack"),
  packet: document.getElementById("packet"),
  steps: document.getElementById("steps"),
  play: document.getElementById("play"),
  reset: document.getElementById("reset"),
  speed: document.getElementById("speed"),
  staticInfo: document.getElementById("static-info"),
  bind: {
    title: document.querySelector('[data-bind="title"]'),
    step: document.querySelector('[data-bind="step"]'),
    lead: document.querySelector('[data-bind="lead"]'),
    staticTitle: document.querySelector('[data-bind="staticTitle"]'),
    staticDefinition: document.querySelector('[data-bind="staticDefinition"]'),
    staticPurpose: document.querySelector('[data-bind="staticPurpose"]'),
    staticExamples: document.querySelector('[data-bind="staticExamples"]'),
  },
  layers: Object.fromEntries(
    LAYER_ORDER.map((k) => [k, document.querySelector(`.layer[data-layer="${k}"]`)])
  ),
  actionButtons: Array.from(document.querySelectorAll(".action[data-action]")),
};

/* ---------- STATE ---------- */

const state = {
  action: "word",
  isPlaying: false,
  currentStep: -1,
  timer: null,
  speed: 1,
};

/* ---------- RENDERING ---------- */

function renderAction(actionKey) {
  state.action = actionKey;
  state.currentStep = -1;
  cancelTimer();

  els.actionButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.action === actionKey);
  });

  // Hide static info when an action is selected
  if (actionKey === "explore") {
    showExplore();
    return;
  }

  els.staticInfo.hidden = true;
  document.getElementById("controls").style.display = "";

  const action = ACTIONS[actionKey];
  els.bind.title.textContent = action.title;
  els.bind.step.textContent = `${action.steps.length} Schritte`;
  els.bind.lead.textContent = action.lead;

  els.steps.innerHTML = "";
  action.steps.forEach((step, i) => {
    const li = document.createElement("li");
    li.dataset.idx = String(i);
    li.innerHTML = `
      <span class="step-num">${i + 1}</span>
      <span class="step-body">
        <strong>${step.title}</strong>
        <span>${step.text}</span>
      </span>
    `;
    els.steps.appendChild(li);
  });

  resetVisuals();
  els.play.textContent = "▶ Animation starten";
  els.reset.disabled = true;
}

function showExplore() {
  document.getElementById("controls").style.display = "none";
  els.bind.title.textContent = "Erkunden";
  els.bind.step.textContent = "Klick eine Schicht";
  els.bind.lead.textContent =
    "Wähle direkt eine Schicht im 3D-Stack rechts, um Definition, Aufgabe und Beispiele zu sehen.";
  els.steps.innerHTML = "";
  resetVisuals();
  showStaticLayer("application");
}

function showStaticLayer(key) {
  const data = LAYER_INFO[key];
  if (!data) return;
  els.staticInfo.hidden = false;
  els.bind.staticTitle.textContent = data.title;
  els.bind.staticDefinition.textContent = data.definition;
  els.bind.staticPurpose.textContent = data.purpose;

  // Subcategories (z.B. Anwendungssoftware mit BWL/Technisch/Querschnitt)
  // werden statt der flachen Beispielliste gruppiert dargestellt.
  els.bind.staticExamples.innerHTML = "";
  const subWrap = document.getElementById("subcats");
  subWrap.innerHTML = "";

  if (Array.isArray(data.subcategories) && data.subcategories.length) {
    subWrap.hidden = false;
    els.bind.staticExamples.parentElement.querySelector(".examples-heading").hidden = true;
    els.bind.staticExamples.hidden = true;

    for (const sub of data.subcategories) {
      const card = document.createElement("article");
      card.className = "subcat";
      card.innerHTML = `
        <header class="subcat__head">
          <span class="subcat__icon">${sub.icon}</span>
          <h5 class="subcat__title">${sub.title}</h5>
        </header>
        <p class="subcat__desc">${sub.desc}</p>
        <ul class="subcat__examples"></ul>
      `;
      const ul = card.querySelector(".subcat__examples");
      for (const ex of sub.examples) {
        const li = document.createElement("li");
        li.textContent = ex;
        ul.appendChild(li);
      }
      subWrap.appendChild(card);
    }
  } else {
    subWrap.hidden = true;
    els.bind.staticExamples.parentElement.querySelector(".examples-heading").hidden = false;
    els.bind.staticExamples.hidden = false;
    for (const ex of data.examples || []) {
      const li = document.createElement("li");
      li.textContent = ex;
      els.bind.staticExamples.appendChild(li);
    }
  }

  Object.entries(els.layers).forEach(([k, el]) => {
    el.classList.toggle("is-static-active", k === key);
  });
}

function resetVisuals() {
  for (const el of Object.values(els.layers)) {
    el.classList.remove("is-pulsing");
    el.classList.remove("is-static-active");
    if (el.tagName === "BUTTON") el.setAttribute("aria-pressed", "false");
  }
  els.packet.classList.remove("is-visible");
  els.packet.style.top = `-22px`;
  els.steps.querySelectorAll("li").forEach((li) => {
    li.classList.remove("is-active");
    li.classList.remove("is-done");
  });
}

/* ---------- ANIMATION ---------- */

function cancelTimer() {
  if (state.timer) {
    clearTimeout(state.timer);
    state.timer = null;
  }
}

function getLayerCenterY(key) {
  const stackRect = els.stack.getBoundingClientRect();
  const layerRect = els.layers[key].getBoundingClientRect();
  return layerRect.top - stackRect.top + layerRect.height / 2 - 11; // 11 = half packet
}

function startAnimation() {
  if (state.action === "explore") return;
  cancelTimer();
  resetVisuals();
  state.isPlaying = true;
  state.currentStep = -1;
  els.play.textContent = "⏸ Pause";
  els.reset.disabled = false;
  els.packet.classList.add("is-visible");

  // small delay so packet appears before moving
  state.timer = setTimeout(() => stepForward(), 200);
}

function pauseAnimation() {
  cancelTimer();
  state.isPlaying = false;
  els.play.textContent = "▶ Weiter";
}

function stepForward() {
  const action = ACTIONS[state.action];
  if (!action) return;
  state.currentStep += 1;
  const idx = state.currentStep;

  if (idx >= action.steps.length) {
    finishAnimation();
    return;
  }

  const step = action.steps[idx];
  const targetY = getLayerCenterY(step.layer);
  els.packet.style.top = `${targetY}px`;

  // Mark step states
  els.steps.querySelectorAll("li").forEach((li, i) => {
    li.classList.toggle("is-active", i === idx);
    li.classList.toggle("is-done", i < idx);
  });

  // Pulse the layer slightly after packet arrives
  const moveMs = 600 / state.speed;
  const stayMs = 1200 / state.speed;

  state.timer = setTimeout(() => {
    pulseLayer(step.layer);
    state.timer = setTimeout(() => {
      if (state.isPlaying) stepForward();
    }, stayMs);
  }, moveMs);
}

function pulseLayer(key) {
  const el = els.layers[key];
  if (!el) return;
  el.classList.remove("is-pulsing");
  // force reflow to restart animation
  void el.offsetWidth;
  el.classList.add("is-pulsing");
}

function finishAnimation() {
  state.isPlaying = false;
  els.play.textContent = "↻ Nochmal";
  els.steps.querySelectorAll("li").forEach((li) => {
    li.classList.remove("is-active");
    li.classList.add("is-done");
  });
}

function resetAnimation() {
  cancelTimer();
  state.isPlaying = false;
  state.currentStep = -1;
  resetVisuals();
  els.play.textContent = "▶ Animation starten";
  els.reset.disabled = true;
}

/* ---------- EVENTS ---------- */

els.actionButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderAction(btn.dataset.action));
});

Object.entries(els.layers).forEach(([key, el]) => {
  if (el.tagName !== "BUTTON") return;
  el.addEventListener("click", () => {
    // Switch to explore mode on direct layer click
    if (state.action !== "explore") renderAction("explore");
    showStaticLayer(key);
  });
});

els.play.addEventListener("click", () => {
  if (!state.isPlaying && state.currentStep >= ACTIONS[state.action].steps.length - 1) {
    startAnimation();
  } else if (state.isPlaying) {
    pauseAnimation();
  } else if (state.currentStep === -1) {
    startAnimation();
  } else {
    state.isPlaying = true;
    els.play.textContent = "⏸ Pause";
    stepForward();
  }
});

els.reset.addEventListener("click", resetAnimation);

els.speed.addEventListener("change", (e) => {
  state.speed = parseFloat(e.target.value) || 1;
});

/* ---------- INIT ---------- */

renderAction("word");
