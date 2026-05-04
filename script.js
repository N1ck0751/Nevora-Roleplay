const COOKIE_KEY = "nevoraCookiePrefs";
const LANGUAGE_KEY = "nevoraLanguage";

const translations = {
  de: {
    pageTitle: "Nevora | Roleplay mit Niveau",
    navPhilosophy: "Philosophie",
    navWorld: "Welt",
    navJoin: "Beitreten",
    navSettings: "Einstellungen",
    heroBadge: "Server Online | Whitelist RP | Story-first",
    heroTitle: "Nevora",
    heroSubtitle: "Roleplay mit Niveau",
    heroCopy:
      "Ein FiveM Roleplay-Projekt für lebendige Geschichten, authentische Charaktere und ein respektvolles Miteinander.",
    discordCta: "Discord beitreten",
    readPhilosophy: "Philosophie lesen",
    metricRespect: "Respekt als Basis",
    metricStories: "Stunden Story-Fokus",
    metricProject: "Gemeinsames Projekt",
    tickerOne: "Authentisch bleiben",
    tickerTwo: "Geschichten statt Ego",
    tickerThree: "IC bleibt IC",
    tickerFour: "Fairplay in jeder Szene",
    tickerFive: "Gemeinschaft vor Dominanz",
    tickerSix: "Qualität vor Lautstärke",
    philosophyEyebrow: "Unsere Serverphilosophie",
    philosophyTitle: "Roleplay entsteht durch Haltung.",
    philosophyP1:
      "Willkommen auf NEVORA, einem Ort, an dem wir gemeinsam eine lebendige, authentische und spannende RP-Welt erschaffen. Unser Ziel ist es nicht, bloß Regeln durchzusetzen, sondern eine Atmosphäre zu schaffen, in der sich jede Spielerin und jeder Spieler frei entfalten, Geschichten erzählen und Teil eines einzigartigen Projekts werden kann.",
    philosophyP2:
      "Wir glauben, dass gutes Roleplay nicht nur durch Paragraphen entsteht, sondern durch Haltung. Deshalb haben wir eine Philosophie entwickelt, die unser Serverleben prägt - ganz gleich, ob du Cop, Zivilist, Mediziner oder Teil der Unterwelt bist.",
    worldEyebrow: "Worum geht's auf Nevora?",
    worldTitle: "Nevora ist kein Spielplatz. Es ist eine Bühne.",
    worldCopy:
      "Wir wollen gemeinsam Geschichten erschaffen, die fesseln, überraschen und manchmal auch zum Nachdenken anregen. Hier ist Platz für Drama, Spannung und Emotion, aber auch für Menschlichkeit und Fairness.",
    signalLive: "Storyline aktiv",
    signalOne: "Ein Charakter trifft Entscheidungen, die Folgen haben.",
    signalTwo: "Eine Fraktion gewinnt Tiefe durch Konsequenzen.",
    signalThree: "Eine Szene bleibt fair, auch wenn sie intensiv wird.",
    principlesEyebrow: "Nevora Kodex",
    principlesTitle: "Was unser RP prägt",
    principleAuthenticTitle: "Authentizität vor Übertreibung",
    principleAuthenticCopy:
      "Deine Figur sollte in die Welt passen. Sei glaubwürdig, konsistent und denk daran, dass weniger manchmal mehr ist.",
    principleAtmosphereTitle: "Atmosphäre vor Ego",
    principleAtmosphereCopy:
      "Es geht nicht ums Gewinnen, sondern um das gemeinsame Erleben. Wer nur spielt, um zu dominieren, ist bei uns fehl am Platz.",
    principleOocTitle: "OOC bleibt draußen",
    principleOocCopy:
      "Anspielungen auf Regeln oder das reale Leben gehören nicht ins RP. Bleib in deiner Rolle und respektiere das Setting.",
    principleRespectTitle: "Respekt als Grundlage",
    principleRespectCopy:
      "Auch wenn es hitzig wird: Dein Gegenüber ist ein Mensch mit Zeit, Mühe und Leidenschaft fürs RP. Beleidigungen, Metagaming oder Power-RP zerstören dieses Erlebnis.",
    principleCommunityTitle: "Gemeinschaftsprojekt",
    principleCommunityCopy:
      "Kein Charakter steht über dem Projekt. Wir erzählen gemeinsam Geschichten - miteinander und nicht gegeneinander.",
    principleQualityTitle: "Philosophie vor Paragraphen",
    principleQualityCopy:
      "Wer wiederholt gegen den Geist von Nevora handelt, muss mit Ausschluss rechnen, selbst wenn kein expliziter Regelverstoß vorliegt.",
    consequenceEyebrow: "Wenn man es ignoriert",
    consequenceTitle: "Unsere Philosophie steht über jedem Paragraphen.",
    consequenceCopy:
      "Spielerinnen und Spieler, die wiederholt gegen den Geist unserer Serverphilosophie handeln, müssen mit einem Ausschluss rechnen, selbst wenn kein expliziter Regelverstoß vorliegt.",
    joinEyebrow: "Nevora lebt durch euch",
    joinTitle: "Gestalte eine Welt mit Kreativität, Qualität und Respekt.",
    joinCopy:
      "Egal, ob du neu dabei bist oder bereits lange auf dem Server spielst - jede einzelne Person ist eingeladen, mit uns eine Welt zu gestalten. Wenn du das suchst, bist du hier genau richtig.",
    stepOneTitle: "Discord betreten",
    stepOneCopy: "Komm auf den Discord und lerne die Community sowie die wichtigsten Infos kennen.",
    stepTwoTitle: "Charakter denken",
    stepTwoCopy: "Baue eine glaubwürdige Figur mit Motivation, Grenzen und Platz für Entwicklung.",
    stepThreeTitle: "Geschichte schreiben",
    stepThreeCopy: "Betritt Nevora mit Respekt, Haltung und Lust auf starke gemeinsame Szenen.",
    serverStepsEyebrow: "Dein Weg zu Nevora",
    serverStepsTitle: "In 4 Schritten auf unseren Server",
    serverStepOneTitle: "FiveM installieren",
    serverStepOneCopy: "Lade FiveM herunter und installiere es auf deinem Computer.",
    serverStepTwoTitle: "Discord beitreten",
    serverStepTwoCopy: "Komm auf unseren Discord und lerne die Community kennen.",
    serverStepThreeTitle: "FiveM starten",
    serverStepThreeCopy: "Starte FiveM, suche nach 'Nevora Roleplay' in der Serverliste und verbinde dich direkt mit uns.",
    serverStepFourTitle: "Charakter erstellen",
    serverStepFourCopy: "Erstelle deinen eigenen einzigartigen Charakter und starte anschließend deine Einreise.",
    fivemDownloadText: "FiveM kostenlos herunterladen und los geht's:",
    fivemDownloadCta: "FiveM herunterladen",
    featuresEyebrow: "Das macht uns aus",
    featuresTitle: "Was Nevora Roleplay ausmacht",
    featureOneTitle: "Full Custom Scripts",
    featureOneCopy: "Einzigartige Skripte, die nur auf Nevora verfügbar sind und das Gameplay perfektionieren.",
    featureTwoTitle: "Realistisches Roleplay",
    featureTwoCopy: "Authentische Geschichten mit tiefem Gameplay-System, das echte Konsequenzen schafft.",
    featureThreeTitle: "Spannende Events",
    featureThreeCopy: "Regelmäßig organisierte Events, die die Community zusammenbringen und unvergessliche Momente schaffen.",
    featureFourTitle: "Aktive Community",
    featureFourCopy: "Eine lebendige und respektvolle Community, die gemeinsam Geschichten erschafft und sich gegenseitig unterstützt.",
    featureFiveTitle: "Professionelles Hosting",
    featureFeatureCopy: "Schnelle Problembehebung bei technischen Schwierigkeiten - unsere Community weiß sofort Bescheid.",
    hostingButtonCta: "Zum Hoster",
    settingsEyebrow: "Einstellungen",
    settingsTitle: "Cookies und Sprache bearbeiten",
    settingsCopy:
      "Passe deine Cookie-Auswahl jederzeit an oder wechsle die Sprache der Webseite. Deutsch ist die Standardsprache.",
    tabCookies: "Cookies",
    tabLanguage: "Sprache",
    cookieEyebrow: "Privatsphäre zuerst",
    cookieTitle: "Cookies bestätigen",
    cookieCopy:
      "Bevor du Nevora betrittst, bestätige bitte deine Cookie-Auswahl. Notwendige Cookies halten die Seite stabil, optionale Cookies helfen bei Komfort und anonymen Verbesserungen.",
    cookieNecessaryTitle: "Notwendige Cookies",
    cookieNecessaryCopy: "Immer aktiv, damit Sprache und Einstellungen funktionieren.",
    cookieAnalyticsTitle: "Analyse Cookies",
    cookieAnalyticsCopy: "Anonyme Hinweise darauf, welche Bereiche gut funktionieren.",
    cookieComfortTitle: "Komfort Cookies",
    cookieComfortCopy: "Merkt sich UI-Vorlieben wie Animationen und Sprache.",
    saveSelection: "Auswahl speichern",
    acceptAll: "Alle akzeptieren",
    saveCookieSettings: "Cookie-Einstellungen speichern",
    cookieSaved: "Cookie-Auswahl gespeichert.",
    activeCookies: "Aktiv:",
    cookieNecessaryLabel: "Notwendig",
    cookieAnalyticsLabel: "Analyse",
    cookieComfortLabel: "Komfort",
    languageGerman: "Standard für Nevora",
    languageEnglish: "Englische Webseiten-Übersetzung",
    languageSaved: "Sprache gespeichert.",
    faqEyebrow: "Kurz gefragt",
    faqTitle: "Was du über Nevora wissen solltest",
    faqOneQ: "Ist Nevora eher Casual oder Serious RP?",
    faqOneA:
      "Nevora setzt auf authentisches, storyorientiertes RP mit Respekt, Konsequenzen und glaubwürdigen Figuren.",
    faqTwoQ: "Warum ist die Philosophie so wichtig?",
    faqTwoA:
      "Weil Regeln allein keine gute Atmosphäre erschaffen. Entscheidend ist, wie Spielerinnen und Spieler miteinander Szenen bauen.",
    faqThreeQ: "Wo kann ich beitreten?",
    faqThreeA: "Direkt über unseren Discord:",
    footerCopy: "Wir sehen uns auf Nevora. Mit Respekt und Vorfreude.",
    footerSettings: "Cookie-Einstellungen",
  },
  en: {
    pageTitle: "Nevora | Roleplay with Standards",
    navPhilosophy: "Philosophy",
    navWorld: "World",
    navJoin: "Join",
    navSettings: "Settings",
    heroBadge: "Server Online | Whitelist RP | Story-first",
    heroTitle: "Nevora",
    heroSubtitle: "Roleplay with Standards",
    heroCopy:
      "A FiveM roleplay project for living stories, authentic characters, and a respectful community experience.",
    discordCta: "Join Discord",
    readPhilosophy: "Read philosophy",
    metricRespect: "Respect as the basis",
    metricStories: "Hours of story focus",
    metricProject: "Shared project",
    tickerOne: "Stay authentic",
    tickerTwo: "Stories over ego",
    tickerThree: "IC stays IC",
    tickerFour: "Fair play in every scene",
    tickerFive: "Community over dominance",
    tickerSix: "Quality over noise",
    philosophyEyebrow: "Our server philosophy",
    philosophyTitle: "Roleplay is shaped by attitude.",
    philosophyP1:
      "Welcome to NEVORA, a place where we create a living, authentic, and exciting RP world together. Our goal is not simply to enforce rules, but to build an atmosphere where every player can grow, tell stories, and become part of a unique project.",
    philosophyP2:
      "We believe good roleplay is not created by paragraphs alone, but by attitude. That is why we have developed a philosophy that shapes life on our server - whether you play a cop, civilian, medic, or someone from the underground.",
    worldEyebrow: "What is Nevora about?",
    worldTitle: "Nevora is not a playground. It is a stage.",
    worldCopy:
      "Together we create stories that captivate, surprise, and sometimes make people think. There is room for drama, tension, and emotion here, but also for humanity and fairness.",
    signalLive: "Storyline active",
    signalOne: "A character makes decisions that carry consequences.",
    signalTwo: "A faction gains depth through believable outcomes.",
    signalThree: "A scene stays fair, even when it becomes intense.",
    principlesEyebrow: "Nevora code",
    principlesTitle: "What shapes our RP",
    principleAuthenticTitle: "Authenticity before exaggeration",
    principleAuthenticCopy:
      "Your character should fit into the world. Stay believable, consistent, and remember that less can sometimes be more.",
    principleAtmosphereTitle: "Atmosphere before ego",
    principleAtmosphereCopy:
      "This is not about winning. It is about a shared experience. Anyone who only plays to dominate is in the wrong place here.",
    principleOocTitle: "OOC stays outside",
    principleOocCopy:
      "References to rules or real life do not belong in RP. Stay in character and respect the setting.",
    principleRespectTitle: "Respect as the foundation",
    principleRespectCopy:
      "Even when things get heated, the person across from you invests time, effort, and passion into RP. Insults, metagaming, and power RP destroy that experience.",
    principleCommunityTitle: "Community project",
    principleCommunityCopy:
      "No character stands above the project. We tell stories together - with each other, not against each other.",
    principleQualityTitle: "Philosophy before paragraphs",
    principleQualityCopy:
      "Players who repeatedly act against the spirit of Nevora may be removed, even if there is no explicit rule breach.",
    consequenceEyebrow: "If it is ignored",
    consequenceTitle: "Our philosophy stands above every paragraph.",
    consequenceCopy:
      "Players who repeatedly act against the spirit of our server philosophy must expect removal, even if there is no explicit rule breach.",
    joinEyebrow: "Nevora lives through you",
    joinTitle: "Shape a world with creativity, quality, and respect.",
    joinCopy:
      "Whether you are new or have been playing for a long time, every person is invited to build this world with us. If that is what you are looking for, you are in the right place.",
    stepOneTitle: "Enter Discord",
    stepOneCopy: "Join the Discord and get to know the community and the most important information.",
    stepTwoTitle: "Think character",
    stepTwoCopy: "Build a believable character with motivation, boundaries, and room for growth.",
    stepThreeTitle: "Write history",
    stepThreeCopy: "Enter Nevora with respect, attitude, and the desire for strong shared scenes.",
    serverStepsEyebrow: "Your path to Nevora",
    serverStepsTitle: "In 4 steps to our server",
    serverStepOneTitle: "Install FiveM",
    serverStepOneCopy: "Download FiveM and install it on your computer.",
    serverStepTwoTitle: "Join Discord",
    serverStepTwoCopy: "Come to our Discord and get to know the community.",
    serverStepThreeTitle: "Start FiveM",
    serverStepThreeCopy: "Start FiveM, search for 'Nevora Roleplay' in the server list and connect directly with us.",
    serverStepFourTitle: "Create Character",
    serverStepFourCopy: "Create your own unique character and start your arrival.",
    fivemDownloadText: "Download FiveM for free and get started:",
    fivemDownloadCta: "Download FiveM",
    featuresEyebrow: "That's what makes us special",
    featuresTitle: "What Nevora Roleplay is all about",
    featureOneTitle: "Full Custom Scripts",
    featureOneCopy: "Unique scripts available only on Nevora that perfect the gameplay experience.",
    featureTwoTitle: "Realistic Roleplay",
    featureTwoCopy: "Authentic stories with a deep gameplay system that creates real consequences.",
    featureThreeTitle: "Exciting Events",
    featureThreeCopy: "Regularly organized events that bring the community together and create unforgettable moments.",
    featureFourTitle: "Active Community",
    featureFourCopy: "A vibrant and respectful community that creates stories together and supports each other.",
    featureFiveTitle: "Professional Hosting",
    featureFeatureCopy: "Fast problem resolution for technical issues - our community knows immediately.",
    hostingButtonCta: "Visit Hoster",
    settingsEyebrow: "Settings",
    settingsTitle: "Edit cookies and language",
    settingsCopy:
      "Adjust your cookie selection at any time or switch the website language. German is the default language.",
    tabCookies: "Cookies",
    tabLanguage: "Language",
    cookieEyebrow: "Privacy first",
    cookieTitle: "Confirm cookies",
    cookieCopy:
      "Before entering Nevora, please confirm your cookie choices. Necessary cookies keep the site stable, while optional cookies help comfort and anonymous improvements.",
    cookieNecessaryTitle: "Necessary cookies",
    cookieNecessaryCopy: "Always active so language and settings can work.",
    cookieAnalyticsTitle: "Analytics cookies",
    cookieAnalyticsCopy: "Anonymous hints about which sections work well.",
    cookieComfortTitle: "Comfort cookies",
    cookieComfortCopy: "Remembers UI preferences such as animations and language.",
    saveSelection: "Save selection",
    acceptAll: "Accept all",
    saveCookieSettings: "Save cookie settings",
    cookieSaved: "Cookie selection saved.",
    activeCookies: "Active:",
    cookieNecessaryLabel: "Necessary",
    cookieAnalyticsLabel: "Analytics",
    cookieComfortLabel: "Comfort",
    languageGerman: "Default for Nevora",
    languageEnglish: "English website translation",
    languageSaved: "Language saved.",
    faqEyebrow: "Quick questions",
    faqTitle: "What you should know about Nevora",
    faqOneQ: "Is Nevora casual or serious RP?",
    faqOneA:
      "Nevora focuses on authentic, story-oriented RP with respect, consequences, and believable characters.",
    faqTwoQ: "Why is the philosophy so important?",
    faqTwoA:
      "Because rules alone do not create a good atmosphere. What matters is how players build scenes together.",
    faqThreeQ: "Where can I join?",
    faqThreeA: "Directly through our Discord:",
    footerCopy: "See you on Nevora. With respect and anticipation.",
    footerSettings: "Cookie settings",
  },
};

const elements = {
  cookieGate: document.querySelector("#cookieGate"),
  gateAnalytics: document.querySelector("#gateAnalytics"),
  gateComfort: document.querySelector("#gateComfort"),
  settingsAnalytics: document.querySelector("#settingsAnalytics"),
  settingsComfort: document.querySelector("#settingsComfort"),
  cookieStatus: document.querySelector("#cookieStatus"),
  languageStatus: document.querySelector("#languageStatus"),
  settingsModal: document.querySelector("#settingsModal"),
  closeSettings: document.querySelector("#closeSettings"),
  settingsBackdrop: document.querySelector("#settingsBackdrop"),
};

function getCurrentLanguage() {
  const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
  return translations[storedLanguage] ? storedLanguage : "de";
}

function applyTranslations(language) {
  const locale = translations[language] ? language : "de";
  const dictionary = translations[locale];

  document.documentElement.lang = locale;
  document.title = dictionary.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  document.querySelectorAll('input[name="siteLanguage"]').forEach((radio) => {
    radio.checked = radio.value === locale;
  });

  updateCookieStatus();
}

function getCookiePreferences() {
  const fallback = {
    necessary: true,
    analytics: false,
    comfort: false,
  };

  try {
    return {
      ...fallback,
      ...JSON.parse(localStorage.getItem(COOKIE_KEY)),
    };
  } catch {
    return fallback;
  }
}

function hasCookieConsent() {
  return Boolean(localStorage.getItem(COOKIE_KEY));
}

function syncCookieInputs(preferences = getCookiePreferences()) {
  const { analytics, comfort } = preferences;
  [elements.gateAnalytics, elements.settingsAnalytics].forEach((input) => {
    if (input) input.checked = Boolean(analytics);
  });
  [elements.gateComfort, elements.settingsComfort].forEach((input) => {
    if (input) input.checked = Boolean(comfort);
  });
}

function updateCookieStatus() {
  if (!elements.cookieStatus) return;

  const dictionary = translations[getCurrentLanguage()];
  const preferences = getCookiePreferences();
  const active = [dictionary.cookieNecessaryLabel];

  if (preferences.analytics) active.push(dictionary.cookieAnalyticsLabel);
  if (preferences.comfort) active.push(dictionary.cookieComfortLabel);

  elements.cookieStatus.textContent = `${dictionary.activeCookies} ${active.join(", ")}`;
}

function saveCookiePreferences(nextPreferences) {
  const preferences = {
    necessary: true,
    analytics: Boolean(nextPreferences.analytics),
    comfort: Boolean(nextPreferences.comfort),
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(COOKIE_KEY, JSON.stringify(preferences));
  syncCookieInputs(preferences);
  updateCookieStatus();
  hideCookieGate();

  if (elements.cookieStatus) {
    elements.cookieStatus.textContent = translations[getCurrentLanguage()].cookieSaved;
  }
}

function showCookieGate() {
  if (!elements.cookieGate) return;

  document.body.classList.add("cookie-locked");
  elements.cookieGate.classList.add("active");
  elements.cookieGate.querySelector(".cookie-dialog")?.classList.add("visible");
}

function hideCookieGate() {
  if (!elements.cookieGate) return;

  document.body.classList.remove("cookie-locked");
  elements.cookieGate.classList.remove("active");
}

function openSettings(tabName = "cookies") {
  if (!elements.settingsModal) return;

  setActiveTab(tabName);
  elements.settingsModal.hidden = false;
  requestAnimationFrame(() => {
    elements.settingsModal.classList.add("active");
    elements.settingsModal.querySelector(".modal-shell")?.classList.add("visible");
    document.body.classList.add("modal-locked");
    elements.closeSettings?.focus();
  });
}

function closeSettings() {
  if (!elements.settingsModal) return;

  elements.settingsModal.classList.remove("active");
  document.body.classList.remove("modal-locked");

  window.setTimeout(() => {
    if (!elements.settingsModal.classList.contains("active")) {
      elements.settingsModal.hidden = true;
    }
  }, 180);
}

function setActiveTab(tabName) {
  document.querySelectorAll(".tab-button").forEach((button) => {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const isActive = panel.id === `${tabName}Panel`;
    panel.classList.toggle("active", isActive);
    panel.hidden = !isActive;
  });
}

function setupRevealAnimations() {
  const revealNodes = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function setupFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    });
  });
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const duration = 1100;

  const animateCounter = (node) => {
    const target = Number(node.dataset.count);
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      node.textContent = target === 1 ? value : `${value}+`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupTicker() {
  const ticker = document.querySelector(".ticker-track");
  if (!ticker || ticker.dataset.cloned) return;

  ticker.innerHTML += ticker.innerHTML;
  ticker.dataset.cloned = "true";
}

function setupEvents() {
  // Cookie Gate Events
  document.querySelector("#acceptAllCookies")?.addEventListener("click", () => {
    saveCookiePreferences({ analytics: true, comfort: true });
  });

  document.querySelector("#saveGateSelection")?.addEventListener("click", () => {
    saveCookiePreferences({
      analytics: elements.gateAnalytics?.checked,
      comfort: elements.gateComfort?.checked,
    });
  });

  // Settings Modal Events
  document.querySelector("#saveCookieSettings")?.addEventListener("click", () => {
    saveCookiePreferences({
      analytics: elements.settingsAnalytics?.checked,
      comfort: elements.settingsComfort?.checked,
    });
  });

  document.querySelector("#openSettings")?.addEventListener("click", () => openSettings("cookies"));
  document.querySelector("#footerSettings")?.addEventListener("click", () => openSettings("cookies"));
  elements.closeSettings?.addEventListener("click", closeSettings);
  elements.settingsBackdrop?.addEventListener("click", closeSettings);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && elements.settingsModal?.classList.contains("active")) {
      closeSettings();
    }
  });

  document.querySelectorAll(".tab-button").forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.tab));
  });

  document.querySelectorAll('input[name="siteLanguage"]').forEach((radio) => {
    radio.addEventListener("change", (event) => {
      const language = event.target.value;
      localStorage.setItem(LANGUAGE_KEY, language);
      applyTranslations(language);

      if (elements.languageStatus) {
        elements.languageStatus.textContent = translations[language].languageSaved;
      }
    });
  });
}

// ===== NEUE ANIMIERTE FEATURES =====

/**
 * Parallax-Effekt für das Hintergrundbild
 */
function setupParallax() {
  const heroSection = document.querySelector(".hero-section");
  if (!heroSection) return;

  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    heroSection.style.backgroundPosition = `center ${scrolled * 0.5}px`;
  });
}

/**
 * Hover-Glow-Effekt für interaktive Elemente
 */
function setupHoverGlow() {
  const navLinks = document.querySelectorAll(".nav-links a");
  const buttons = document.querySelectorAll(".join-button, .hero-actions a");

  [navLinks, buttons].forEach((elements) => {
    elements.forEach((element) => {
      element.addEventListener("mousemove", (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        element.style.setProperty("--glow-x", `${x}px`);
        element.style.setProperty("--glow-y", `${y}px`);
      });
    });
  });
}

/**
 * Scroll-Animation für Karten
 */
function setupScrollAnimations() {
  const cards = document.querySelectorAll(".principle-card, .step-card, .server-step-card");

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.style.animation = "float 3s ease-in-out infinite";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  cards.forEach((card) => observer.observe(card));
}

/**
 * Floating-Animation aktivieren
 */
function setupFloatingElements() {
  const elements = document.querySelectorAll("[data-float]");
  elements.forEach((el, index) => {
    el.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
  });
}

/**
 * Mouse-Trail Effekt
 */
function setupMouseTrail() {
  let lastX = 0;
  let lastY = 0;

  document.addEventListener("mousemove", (e) => {
    lastX = e.clientX;
    lastY = e.clientY;

    // Optional: Trail-Effekt für spezielle Bereiche
    const heroSection = document.querySelector(".hero-section");
    if (heroSection && e.clientY < heroSection.offsetHeight) {
      const glow = document.querySelector(".site-glow");
      if (glow) {
        glow.style.opacity = "0.6";
      }
    }
  });
}

/**
 * Text-Shimmer-Effekt
 */
function setupTextShimmer() {
  const titles = document.querySelectorAll("h1, h2, h3");
  titles.forEach((title) => {
    title.style.backgroundImage =
      "linear-gradient(90deg, #f2fbf7, #21ff9f, #f2fbf7)";
    title.style.backgroundSize = "200% auto";
    title.style.backgroundClip = "text";
    title.style.webkitBackgroundClip = "text";
    title.style.webkitTextFillColor = "transparent";
  });
}

/**
 * Page Load Animation
 */
function setupPageLoadAnimation() {
  const elements = document.querySelectorAll("main > *");
  elements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.animation = `reveal ${0.6 + index * 0.1}s ease-out forwards`;
  });
}

function init() {
  setupTicker();
  setupEvents();
  setupFaqAccordion();
  syncCookieInputs();
  applyTranslations(getCurrentLanguage());
  setupRevealAnimations();
  setupCounters();

  if (!hasCookieConsent()) {
    showCookieGate();
  }
}

document.addEventListener("DOMContentLoaded", init);
