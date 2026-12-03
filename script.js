(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ================= TRANSLATIONS ================= */
  const STRINGS = {
    en: {
      locale: "en",
      title: "“The app does not work” — Rehabilitation Center 🩹",
      progress: "Recovery",
      record: (d) => "Record: " + d + " days",
      incidents: [
        "🔔 Someone just said it again.",
        "🔔 Oh no. Another one.",
        "🔔 “It's broken” — also counts.",
        "🔔 “Nothing works!!!” — counts double.",
        "🔔 A screenshot of a blank page. Counts.",
      ],
      thoughts: [
        "Is the server on fire? 🔥",
        "Is their Wi-Fi off? 📵",
        "Did they forget the password? 🔑",
        "Is it a different app entirely? 🤷",
        "Did the cat walk on the keyboard? 🐈",
        "Is it slow, or actually broken? 🐢",
        "Did it ever work? 🤔",
        "Which button? There are 214 buttons. 🔘",
        "Is it on the phone or the computer? 📱💻",
        "Is the whole internet down? 🌍",
        "Is the screen just… turned off? 🖥️",
        "Are they using Internet Explorer 6? 🦖",
        "Did they click the button or just look at it? 👀",
        "Is it a bug, or a feature they don't like? 🎭",
        "Was it working yesterday? 📅",
        "Did someone else change something? 👻",
        "Is it the printer again? 🖨️",
        "Is it Mercury in retrograde? 🪐",
      ],
      quiz: [
        {
          q: "Your login isn't working. Which message do you send?",
          options: [
            { t: "LOGIN IS BROKEN!!! 😡😡😡" },
            { t: "On the phone app I typed my email and the new password I set 5 minutes ago. It says “Wrong password”. Screenshot attached 📸", ok: true },
          ],
        },
        {
          q: "A page looks weird. Which message helps more?",
          options: [
            { t: "On the Dashboard, in Safari on my iPhone, the “Pay” button is hidden behind the menu, so I can't tap it. Happens every time. Screenshot attached 📸", ok: true },
            { t: "It looks weird." },
          ],
        },
        {
          q: "Last one! Which is the best bug report?",
          options: [
            { t: "It doesn't work." },
            { t: "It does not work." },
            { t: "Neither! Where are the Magic Words?! ✨", ok: true },
          ],
        },
      ],
      trickPraise: "🏆 Trick question, and you nailed it! Both of those say nothing at all.",
      praise: [
        "🌟 Gold sticker! The developer is smiling.",
        "🎉 Yes! A bug was caught thanks to you.",
        "🦸 Hero move. The developer just wiped away a tear of joy.",
      ],
      oops: [
        "😢 Oopsie! The developer is now crying into their coffee. Try another one!",
        "🙈 Hmm, the developer is still guessing… try again!",
        "🐛 The bug escaped! Try another one.",
      ],
      score: (k, n) =>
        k === n ? `Perfect score: ${k}/${n}! 🌟🌟🌟 You're basically a developer now.`
        : k > 0 ? `You got ${k}/${n} on the first try. Very good! Practice makes perfect. 💪`
        : `0/${n} on the first try… but you got there in the end! That's what rehab is for. 🤗`,
      report: (r) =>
`🐛 Bug report

👆 What I did:
${r.did}

🤔 What I expected:
${r.expected}

😱 What happened instead:
${r.actual}

📍 Where:
${r.where}

🔁 Does it happen again?
${r.again}

📸 Screenshot: ${r.shot ? "attached ✅" : "not attached ❌"}

— written after graduating from https://rehab.pasi.pl 🎓`,
      copy: "📋 Copy my bug report",
      copied: "✅ Copied! Now paste it to your developer",
      copyFail: "😬 Couldn't copy, please select the text by hand",
      graduated: "Graduated! 🎓✨",
      squashAria: "Squash this bug",
      squashLines: [
        "Squashed! You knew exactly where it was. 🎯",
        "See? Easy when you know WHERE the bug is. 📍",
        "Bug fixed in 0.2 seconds. That's the power of a precise location! ⚡",
        "If only every bug came with coordinates… 🗺️",
        "Another one bites the dust. 💀",
      ],
      squashCount: (n) => `(${n} squashed)`,
    },

    pl: {
      locale: "pl-PL",
      title: "„Aplikacja nie działa” — Ośrodek Terapii 🩹",
      progress: "Terapia",
      record: (d) => "Rekord: " + d + " dnia",
      incidents: [
        "🔔 Ktoś właśnie znowu to powiedział.",
        "🔔 O nie. Kolejny raz.",
        "🔔 „Zepsuło się” — też się liczy.",
        "🔔 „NIC NIE DZIAŁA!!!” — liczy się podwójnie.",
        "🔔 Zrzut ekranu pustej strony. Liczy się.",
      ],
      thoughts: [
        "Czy serwer się pali? 🔥",
        "Czy Wi-Fi jest wyłączone? 📵",
        "Czy hasło wyleciało z głowy? 🔑",
        "Czy to w ogóle ta aplikacja? 🤷",
        "Czy kot przeszedł po klawiaturze? 🐈",
        "Działa wolno czy wcale? 🐢",
        "Czy to kiedykolwiek działało? 🤔",
        "Który przycisk? Jest ich 214. 🔘",
        "Telefon czy komputer? 📱💻",
        "Czy padł cały internet? 🌍",
        "Czy monitor jest… włączony? 🖥️",
        "Internet Explorer 6? 🦖",
        "Przycisk kliknięty czy tylko oglądany? 👀",
        "To błąd czy funkcja, która się nie podoba? 🎭",
        "Czy wczoraj działało? 📅",
        "Czy ktoś coś zmieniał? 👻",
        "Czy to znowu drukarka? 🖨️",
        "Czy Merkury jest w retrogradacji? 🪐",
      ],
      quiz: [
        {
          q: "Nie da się zalogować. Którą wiadomość wysyłasz?",
          options: [
            { t: "LOGOWANIE SIĘ ZEPSUŁO!!! 😡😡😡" },
            { t: "W aplikacji na telefonie wpisuję e-mail i nowe hasło (ustawione 5 minut temu). Pojawia się komunikat „Błędne hasło”. Zrzut ekranu w załączniku 📸", ok: true },
          ],
        },
        {
          q: "Strona wygląda dziwnie. Która wiadomość bardziej pomoże?",
          options: [
            { t: "Na stronie głównej, w Safari na iPhonie, przycisk „Zapłać” chowa się pod menu i nie da się go kliknąć. Za każdym razem. Zrzut ekranu w załączniku 📸", ok: true },
            { t: "Dziwnie wygląda." },
          ],
        },
        {
          q: "Ostatnie! Które zgłoszenie jest najlepsze?",
          options: [
            { t: "Nie działa." },
            { t: "Nic nie działa." },
            { t: "Żadne! Gdzie są magiczne słowa?! ✨", ok: true },
          ],
        },
      ],
      trickPraise: "🏆 Podchwytliwe pytanie, ale nie da się Ciebie nabrać! Żadne z nich nic nie mówi.",
      praise: [
        "🌟 Złota naklejka! Programista się uśmiecha.",
        "🎉 Tak! Dzięki Tobie błąd został złapany.",
        "🦸 Bohaterski ruch. Programista właśnie ociera łzę szczęścia.",
      ],
      oops: [
        "😢 Ojej! Programista płacze teraz do kawy. Spróbuj innej odpowiedzi!",
        "🙈 Hmm, programista dalej zgaduje… spróbuj jeszcze raz!",
        "🐛 Błąd uciekł! Spróbuj innej odpowiedzi.",
      ],
      score: (k, n) =>
        k === n ? `Wynik idealny: ${k}/${n}! 🌟🌟🌟 Możesz śmiało iść do pracy w IT.`
        : k > 0 ? `Za pierwszym razem: ${k}/${n}. Bardzo dobrze! Praktyka czyni mistrza. 💪`
        : `0/${n} za pierwszym razem… ale w końcu się udało! Od tego jest terapia. 🤗`,
      report: (r) =>
`🐛 Zgłoszenie błędu

👆 Co robię:
${r.did}

🤔 Czego się spodziewam:
${r.expected}

😱 Co się dzieje zamiast tego:
${r.actual}

📍 Gdzie:
${r.where}

🔁 Czy to się powtarza?
${r.again}

📸 Zrzut ekranu: ${r.shot ? "w załączniku ✅" : "brak ❌"}

— napisane po ukończeniu terapii na https://rehab.pasi.pl/pl/ 🎓`,
      copy: "📋 Kopiuj zgłoszenie",
      copied: "✅ Skopiowane! Teraz wklej je programiście",
      copyFail: "😬 Nie udało się skopiować, zaznacz tekst ręcznie",
      graduated: "Terapia ukończona! 🎓✨",
      squashAria: "Rozgnieć tego robaka",
      squashLines: [
        "Rozgnieciony! Wiadomo było dokładnie, gdzie siedzi. 🎯",
        "Widzisz? Łatwo, kiedy wiadomo, GDZIE jest błąd. 📍",
        "Błąd naprawiony w 0,2 sekundy. Oto moc dokładnej lokalizacji! ⚡",
        "Gdyby tylko każdy błąd przychodził ze współrzędnymi… 🗺️",
        "Kolejny gryzie piach. 💀",
      ],
      squashCount: (n) => `(rozgniecione: ${n})`,
    },
  };

  const lang = (document.documentElement.lang || "en").toLowerCase().startsWith("pl") ? "pl" : "en";
  const T = STRINGS[lang];

  /* ---------- reveal the real title once they're in (link previews only see the bait) ---------- */
  document.title = T.title;

  /* ---------- personalisation: ?name=Anna ---------- */
  const params = new URLSearchParams(location.search);
  const rawName = (params.get("name") || "").trim().slice(0, 40);
  if (rawName) {
    $("#heroName").textContent = rawName;
    $("#pledgeName").value = rawName;
  }
  // keep ?name= when switching language
  document.querySelectorAll(".lang-switch a").forEach((a) => {
    if (location.search) a.href = a.getAttribute("href") + location.search;
  });

  /* ---------- scroll progress ---------- */
  const bar = $("#progressBar");
  const label = $("#progressLabel");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 0;
    bar.style.width = pct + "%";
    label.textContent = T.progress + ": " + pct + "%" + (pct >= 99 ? " 🎉" : "");
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- "days since" counter ---------- */
  const counterValue = $("#counterValue");
  const counterSub = $("#counterSub");
  let secondsSince = 0;
  let nextIncident = 3 + Math.floor(Math.random() * 6);
  setInterval(() => {
    secondsSince++;
    if (secondsSince >= nextIncident) {
      secondsSince = 0;
      nextIncident = 3 + Math.floor(Math.random() * 7);
      counterValue.classList.remove("reset");
      void counterValue.offsetWidth; // restart animation
      counterValue.classList.add("reset");
      counterSub.textContent = pick(T.incidents);
    } else if (secondsSince > 1) {
      const days = (secondsSince / 86400).toLocaleString(T.locale, { minimumFractionDigits: 5, maximumFractionDigits: 5 });
      counterSub.textContent = T.record(days);
    }
  }, 1000);

  /* ---------- developer brain spinner ---------- */
  const brainText = $("#brainText");
  const brainScreen = brainText.parentElement;
  const brainBtn = $("#brainBtn");
  let spinning = false;
  brainBtn.addEventListener("click", () => {
    if (spinning) return;
    spinning = true;
    brainScreen.classList.add("spinning");
    const total = reducedMotion ? 1 : 22;
    let i = 0;
    const tick = () => {
      brainText.textContent = pick(T.thoughts);
      i++;
      if (i < total) {
        setTimeout(tick, 40 + i * i * 0.6);
      } else {
        spinning = false;
        brainScreen.classList.remove("spinning");
      }
    };
    tick();
  });
  // idle slow rotation, so the screen is alive even before clicking
  setInterval(() => { if (!spinning) brainText.textContent = pick(T.thoughts); }, 2600);

  /* ---------- quiz ---------- */
  const quizRoot = $("#quizRoot");
  const quizScore = $("#quizScore");
  let answered = 0;
  let firstTry = 0;

  T.quiz.forEach((item, qi) => {
    const wrap = document.createElement("div");
    wrap.className = "quiz__q card reveal visible";
    const h = document.createElement("h3");
    h.textContent = qi + 1 + ". " + item.q;
    const opts = document.createElement("div");
    opts.className = "quiz__options";
    const fb = document.createElement("p");
    fb.className = "quiz__feedback";
    fb.setAttribute("aria-live", "polite");
    let missed = false;

    item.options.forEach((o) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz__opt";
      b.textContent = o.t;
      b.addEventListener("click", () => {
        if (o.ok) {
          b.classList.add("correct");
          opts.querySelectorAll("button").forEach((x) => {
            x.disabled = true;
            if (x !== b) x.classList.add("dim");
          });
          fb.textContent = qi === T.quiz.length - 1 ? T.trickPraise : pick(T.praise);
          answered++;
          if (!missed) firstTry++;
          if (answered === T.quiz.length) showScore();
        } else {
          missed = true;
          b.classList.add("wrong");
          b.disabled = true;
          fb.textContent = pick(T.oops);
        }
      });
      opts.appendChild(b);
    });

    wrap.append(h, opts, fb);
    quizRoot.appendChild(wrap);
  });

  function showScore() {
    const n = T.quiz.length;
    quizScore.textContent = T.score(firstTry, n);
    quizScore.hidden = false;
    if (firstTry === n) confetti(120);
  }

  /* ---------- bug report builder ---------- */
  const form = $("#builderForm");
  const preview = $("#reportPreview");
  const meterFill = $("#meterFill");
  const meterEmoji = $("#meterEmoji");
  const faces = ["😶", "🙂", "😊", "😃", "🤩", "🥳", "😍"];
  const blank = "_______";

  function buildReport() {
    const f = form.elements;
    const v = (name) => f[name].value.trim();
    const keys = ["did", "expected", "actual", "where", "again"];
    const shot = f.screenshot.checked;
    const filled = keys.filter((k) => v(k)).length + (shot ? 1 : 0);
    const r = { shot };
    keys.forEach((k) => (r[k] = v(k) || blank));

    const text = T.report(r);
    preview.textContent = text;
    meterFill.style.width = Math.round((filled / 6) * 100) + "%";
    meterEmoji.textContent = faces[filled];
    return text;
  }
  form.addEventListener("input", buildReport);
  form.addEventListener("change", buildReport);
  buildReport();

  const copyBtn = $("#copyBtn");
  copyBtn.addEventListener("click", async () => {
    const text = buildReport();
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      ta.remove();
    }
    copyBtn.textContent = ok ? T.copied : T.copyFail;
    if (ok) confetti(60);
    setTimeout(() => (copyBtn.textContent = T.copy), 3000);
  });

  /* ---------- pledge & certificate ---------- */
  const pledgeForm = $("#pledgeForm");
  const gradBtn = $("#graduateBtn");
  const updatePledge = () => { gradBtn.disabled = !pledgeForm.checkValidity(); };
  pledgeForm.addEventListener("input", updatePledge);
  pledgeForm.addEventListener("change", updatePledge);
  updatePledge();

  pledgeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pledgeForm.checkValidity()) return;
    const name = $("#pledgeName").value.trim().slice(0, 40);
    $("#certName").textContent = name;
    $("#certDate").textContent = new Date().toLocaleDateString(T.locale, { year: "numeric", month: "long", day: "numeric" });
    const cert = $("#certificate");
    cert.hidden = false;
    cert.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    confetti(260);
    gradBtn.textContent = T.graduated;
  });
  $("#printBtn").addEventListener("click", () => window.print());

  /* ---------- floating, squashable bugs ---------- */
  const bugsLayer = $("#bugs");
  const toast = $("#squashToast");
  const bugEmojis = ["🐛", "🐞", "🐜"];
  let squashed = 0;
  let toastTimer;
  const bugs = [];

  function spawnBug() {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "bug";
    el.textContent = pick(bugEmojis);
    el.setAttribute("aria-label", T.squashAria);
    el.tabIndex = -1;
    const b = {
      el,
      x: Math.random() * (innerWidth - 40),
      y: Math.random() * (innerHeight - 40),
      a: Math.random() * Math.PI * 2,
      s: 0.3 + Math.random() * 0.5,
      alive: true,
    };
    el.addEventListener("click", () => {
      if (!b.alive) return;
      b.alive = false;
      el.classList.add("squashed");
      squashed++;
      showToast(squashed === 1 ? T.squashLines[0] : `${pick(T.squashLines)} ${T.squashCount(squashed)}`);
      setTimeout(() => {
        el.remove();
        bugs.splice(bugs.indexOf(b), 1);
        setTimeout(spawnBug, 4000 + Math.random() * 6000);
      }, 450);
    });
    bugsLayer.appendChild(el);
    bugs.push(b);
    place(b);
  }

  function place(b) {
    const deg = (b.a * 180) / Math.PI + 90;
    b.el.style.left = b.x + "px";
    b.el.style.top = b.y + "px";
    b.el.style.transform = `rotate(${deg}deg)`;
  }

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  const bugCount = innerWidth < 700 ? 3 : 6;
  for (let i = 0; i < bugCount; i++) spawnBug();

  if (!reducedMotion) {
    const step = () => {
      for (const b of bugs) {
        if (!b.alive) continue;
        b.a += (Math.random() - 0.5) * 0.25;
        b.x += Math.cos(b.a) * b.s;
        b.y += Math.sin(b.a) * b.s;
        if (b.x < 0 || b.x > innerWidth - 40) { b.a = Math.PI - b.a; b.x = Math.max(0, Math.min(innerWidth - 40, b.x)); }
        if (b.y < 0 || b.y > innerHeight - 40) { b.a = -b.a; b.y = Math.max(0, Math.min(innerHeight - 40, b.y)); }
        place(b);
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- confetti ---------- */
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  let pieces = [];
  let running = false;
  const colors = ["#ffd23f", "#ff5c8a", "#3a86ff", "#06d6a0", "#8338ec", "#ff8c42"];

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener("resize", resize);
  resize();

  function confetti(n) {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      pieces.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * innerWidth * 0.3,
        y: innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 16,
        vy: -Math.random() * 14 - 4,
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.4,
        c: pick(colors),
        life: 0,
      });
    }
    if (!running) { running = true; requestAnimationFrame(draw); }
  }

  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pieces = pieces.filter((p) => p.y < innerHeight + 40 && p.life < 400);
    for (const p of pieces) {
      p.life++;
      p.vy += 0.35;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
      ctx.restore();
    }
    if (pieces.length) requestAnimationFrame(draw);
    else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
})();
