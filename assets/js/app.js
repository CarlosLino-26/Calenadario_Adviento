/**
 * =====================================================================
 *  LÓGICA INTERACTIVA DEL CALENDARIO DE ADVIENTO
 * =====================================================================
 */
(() => {
  const config = window.CALENDARIO_CONFIG || { anio: 2026, mes: 12, dias: {} };
  const icons = window.CALENDARIO_ICONS || {};
  const TOTAL_DAYS = 24;
  const STORAGE_KEY = `adviento_abiertos_${config.anio}`;

  // --- Parámetros opcionales de URL para pruebas del creador ---
  // ?vista=previa  -> desbloquea todos los días para probar
  // ?fecha=2026-12-10 -> simula estar en una fecha específica
  const params = new URLSearchParams(window.location.search);
  const isPreviewAll =
    params.get("vista") === "previa" ||
    params.get("preview") === "1" ||
    params.get("admin") === "1";
  const simulatedDateStr = params.get("fecha");

  function getReferenceNow() {
    if (simulatedDateStr && /^\d{4}-\d{2}-\d{2}$/.test(simulatedDateStr)) {
      const [y, m, d] = simulatedDateStr.split("-").map(Number);
      const real = new Date();
      return new Date(y, m - 1, d, real.getHours(), real.getMinutes(), real.getSeconds());
    }
    return new Date();
  }

  // Estado persistente (días que ella ya abrió)
  function loadOpenedDays() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.map(Number) : []);
    } catch {
      return new Set();
    }
  }

  function saveOpenedDays(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...set].sort((a, b) => a - b)));
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }

  const state = {
    openedDays: loadOpenedDays(),
    activeDay: null,
    carouselIndex: 0,
    snowEnabled: true,
    soundEnabled: true,
    toastTimer: null
  };

  // --- Utilidades de fecha y desbloqueo ---
  function getUnlockDate(day) {
    return new Date(config.anio, (config.mes || 12) - 1, day, 0, 0, 0, 0);
  }

  function isDayUnlocked(day) {
    if (isPreviewAll) return true;
    const now = getReferenceNow();
    return now.getTime() >= getUnlockDate(day).getTime();
  }

  function isTodayDay(day) {
    const now = getReferenceNow();
    return (
      now.getFullYear() === config.anio &&
      now.getMonth() + 1 === (config.mes || 12) &&
      now.getDate() === day
    );
  }

  function getUnlockedDaysList() {
    const list = [];
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (isDayUnlocked(d)) list.push(d);
    }
    return list;
  }

  function formatDuration(ms) {
    if (ms <= 0) return "0m";
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    const pad = (n) => String(n).padStart(2, "0");

    if (days > 0) {
      return `${days}d ${pad(hours)}h ${pad(mins)}m`;
    }
    return `${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
  }

  function getDayGift(day) {
    return (config.dias && config.dias[day]) || { titulo: `Día ${day}` };
  }

  function hasGiftContent(gift) {
    if (!gift) return false;
    return Boolean(
      gift.foto ||
      (Array.isArray(gift.fotos) && gift.fotos.length > 0) ||
      gift.video ||
      gift.spotifyEmbed ||
      gift.checklist ||
      gift.tiktok ||
      (gift.carta && (gift.carta.saludo || (gift.carta.texto && gift.carta.texto.length))) ||
      gift.frase
    );
  }

  // --- Referencias DOM ---
  const dom = {
    previewBanner: document.getElementById("preview-banner"),
    previewBannerText: document.getElementById("preview-banner-text"),
    exitPreviewBtn: document.getElementById("exit-preview-btn"),
    headerLine1: document.getElementById("header-line-1"),
    headerPrefix: document.getElementById("header-prefix"),
    headerLine2: document.getElementById("header-line-2"),
    headerYear: document.getElementById("header-year"),
    headerSubtitle: document.getElementById("header-subtitle"),
    progressText: document.getElementById("progress-text"),
    countdownText: document.getElementById("countdown-text"),
    progressBarFill: document.getElementById("progress-bar-fill"),
    progressBarTrack: document.getElementById("progress-bar-track"),
    grid: document.getElementById("calendar-grid"),
    toast: document.getElementById("toast"),
    openAlbumBtn: document.getElementById("open-album-btn"),
    toggleSnowBtn: document.getElementById("toggle-snow-btn"),
    toggleSoundBtn: document.getElementById("toggle-sound-btn"),
    giftModal: document.getElementById("gift-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalDayBadge: document.getElementById("modal-day-badge"),
    modalTitle: document.getElementById("modal-title"),
    unwrapStage: document.getElementById("unwrap-stage"),
    unwrapBtn: document.getElementById("unwrap-btn"),
    giftContent: document.getElementById("gift-content"),
    prevDayBtn: document.getElementById("prev-day-btn"),
    nextDayBtn: document.getElementById("next-day-btn"),
    loveBtn: document.getElementById("love-btn"),
    albumModal: document.getElementById("album-modal"),
    albumCloseBtn: document.getElementById("album-close-btn"),
    albumGrid: document.getElementById("album-grid"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxCloseBtn: document.getElementById("lightbox-close-btn")
  };

  // --- Sonido navideño sutil (Web Audio API, sin archivos externos) ---
  let audioCtx = null;
  function playChime(type = "open") {
    if (!state.soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes =
        type === "open"
          ? [523.25, 659.25, 783.99, 1046.5] // Do-Mi-Sol-Do brillante
          : type === "heart"
            ? [659.25, 880.0]
            : [260, 220]; // Suave toque para día bloqueado

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "locked" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.085);

        gain.gain.setValueAtTime(0.001, now + idx * 0.085);
        gain.gain.exponentialRampToValueAtTime(
          type === "locked" ? 0.05 : 0.09,
          now + idx * 0.085 + 0.02
        );
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.42);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.085);
        osc.stop(now + idx * 0.085 + 0.45);
      });
    } catch {
      // Silencioso si el navegador bloquea audio
    }
  }

  // --- Confeti y nieve en canvas ---
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");
  const snowCanvas = document.getElementById("snow-canvas");
  const snowCtx = snowCanvas.getContext("2d");
  let confettiPieces = [];
  let confettiAnimId = null;

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [confettiCanvas, snowCanvas].forEach((canvas) => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
  }

  function launchConfetti(count = 75) {
    const colors = ["#C92418", "#F48999", "#F5C063", "#FFFFFF", "#FF6B81"];
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.42;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      confettiPieces.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        shape: Math.random() > 0.65 ? "heart" : "rect",
        alpha: 1
      });
    }

    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiPieces = confettiPieces.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 40);

    for (const p of confettiPieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.rotation += p.vRot;
      p.alpha -= 0.011;

      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.alpha);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;

      if (p.shape === "heart") {
        const s = p.size * 0.55;
        confettiCtx.beginPath();
        confettiCtx.moveTo(0, s);
        confettiCtx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.3, 0, -s * 0.4);
        confettiCtx.bezierCurveTo(s * 0.8, -s * 1.3, s * 1.4, -s * 0.2, 0, s);
        confettiCtx.fill();
      } else {
        confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      confettiCtx.restore();
    }

    if (confettiPieces.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimId = null;
      confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // --- Nieve suave en el fondo ---
  const flakes = [];

  function initSnow() {
    flakes.length = 0;
    const count = Math.min(48, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.8 + Math.random() * 3.2,
        speedY: 0.45 + Math.random() * 0.95,
        drift: Math.random() * Math.PI * 2,
        color: Math.random() > 0.35 ? "rgba(244, 137, 153, 0.36)" : "rgba(201, 36, 24, 0.2)"
      });
    }
  }

  function animateSnow() {
    snowCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (state.snowEnabled) {
      for (const f of flakes) {
        f.y += f.speedY;
        f.drift += 0.015;
        f.x += Math.sin(f.drift) * 0.45;
        if (f.y > window.innerHeight + 10) {
          f.y = -10;
          f.x = Math.random() * window.innerWidth;
        }
        snowCtx.beginPath();
        snowCtx.fillStyle = f.color;
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fill();
      }
    }
    requestAnimationFrame(animateSnow);
  }

  // --- Toast avisos ---
  function showToast(message) {
    clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    requestAnimationFrame(() => dom.toast.classList.add("visible"));
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.remove("visible");
      setTimeout(() => {
        dom.toast.hidden = true;
      }, 260);
    }, 3400);
  }

  // --- Corazones flotantes ---
  function spawnFloatingHearts(originEl) {
    const rect = originEl.getBoundingClientRect();
    const hearts = ["❤️", "💖", "💕", "✨"];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = hearts[i % hearts.length];
      span.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 90}px`;
      span.style.top = `${rect.top + (Math.random() - 0.5) * 16}px`;
      span.style.animationDelay = `${i * 0.06}s`;
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 1600);
    }
  }

  // --- Render del encabezado y barra de estado ---
  function initHeader() {
    if (config.tituloLinea1) dom.headerLine1.textContent = config.tituloLinea1;
    if (config.tituloPrefijo) dom.headerPrefix.textContent = config.tituloPrefijo;
    if (config.tituloLinea2) dom.headerLine2.textContent = config.tituloLinea2;
    if (config.anio) dom.headerYear.textContent = String(config.anio);
    if (config.subtitulo) dom.headerSubtitle.textContent = config.subtitulo;

    if (isPreviewAll || simulatedDateStr) {
      dom.previewBanner.hidden = false;
      dom.previewBannerText.textContent = isPreviewAll
        ? "👀 Modo Vista Previa — Todos los 24 días desbloqueados para probar"
        : `📅 Fecha simulada: ${simulatedDateStr}`;
    }
  }

  function updateStatusBar() {
    const unlockedCount = getUnlockedDaysList().length;
    const openedValidCount = [...state.openedDays].filter((d) => isDayUnlocked(d)).length;

    dom.progressText.textContent = `${openedValidCount} / ${TOTAL_DAYS} abiertos`;
    dom.progressBarFill.style.width = `${(openedValidCount / TOTAL_DAYS) * 100}%`;
    dom.progressBarTrack.setAttribute("aria-valuenow", String(openedValidCount));

    const now = getReferenceNow();
    // Buscar próximo día bloqueado
    let nextLockedDay = null;
    for (let d = 1; d <= TOTAL_DAYS; d++) {
      if (!isDayUnlocked(d)) {
        nextLockedDay = d;
        break;
      }
    }

    // Verificar si hay un regalo disponible hoy sin abrir
    const todayUnopened = getUnlockedDaysList().find((d) => isTodayDay(d) && !state.openedDays.has(d));
    const anyUnopened = getUnlockedDaysList().find((d) => !state.openedDays.has(d));

    if (todayUnopened) {
      dom.countdownText.textContent = `✨ ¡El regalo del Día ${todayUnopened} está listo!`;
    } else if (anyUnopened) {
      dom.countdownText.textContent = `🎁 Tienes un regalo sin abrir (Día ${anyUnopened})`;
    } else if (nextLockedDay) {
      const diff = getUnlockDate(nextLockedDay).getTime() - now.getTime();
      dom.countdownText.textContent = `⏳ Día ${nextLockedDay} en ${formatDuration(diff)}`;
    } else if (unlockedCount === TOTAL_DAYS) {
      dom.countdownText.textContent = "🎄 ¡Todos los regalos están desbloqueados!";
    }
  }

  // --- Render de la cuadrícula de los 24 sellos postales ---
  function renderCalendarGrid() {
    dom.grid.innerHTML = "";

    for (let day = 1; day <= TOTAL_DAYS; day++) {
      const iconMeta = icons[day] || {
        theme: day % 2 === 0 ? "red" : "pink",
        numPos: "pos-tr",
        numStyle: "num-white",
        svg: ""
      };
      const unlocked = isDayUnlocked(day);
      const opened = state.openedDays.has(day) && unlocked;
      const isToday = isTodayDay(day) && unlocked;

      const wrapper = document.createElement("div");
      wrapper.className = "stamp-wrapper";
      if (!unlocked) wrapper.classList.add("is-locked");
      if (isToday && !opened) wrapper.classList.add("is-today");
      if (opened) wrapper.classList.add("is-opened");
      wrapper.dataset.day = String(day);

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = `stamp-tile theme-${iconMeta.theme}`;
      tile.setAttribute(
        "aria-label",
        unlocked
          ? `Día ${day} de diciembre${opened ? " (ya abierto)" : " (disponible para abrir)"}`
          : `Día ${day} de diciembre (bloqueado hasta el ${day} de diciembre)`
      );

      const artDiv = document.createElement("div");
      artDiv.className = "stamp-art";
      artDiv.innerHTML = iconMeta.svg;
      tile.appendChild(artDiv);

      if (iconMeta.numPos !== "inside") {
        const numSpan = document.createElement("span");
        numSpan.className = `stamp-number ${iconMeta.numPos} ${iconMeta.numStyle}`;
        numSpan.textContent = String(day);
        tile.appendChild(numSpan);
      }

      wrapper.appendChild(tile);

      // Etiqueta visual exterior
      if (isToday && !opened) {
        const badge = document.createElement("span");
        badge.className = "stamp-badge badge-today";
        badge.textContent = "✨ ¡Abre hoy!";
        wrapper.appendChild(badge);
      } else if (unlocked && !opened) {
        const badge = document.createElement("span");
        badge.className = "stamp-badge badge-available";
        badge.textContent = "🎁 Abrir";
        wrapper.appendChild(badge);
      } else if (opened) {
        const badge = document.createElement("span");
        badge.className = "stamp-badge badge-opened";
        badge.textContent = "♥";
        badge.title = "Ya abierto — clic para volver a ver";
        wrapper.appendChild(badge);
      } else {
        const badge = document.createElement("span");
        badge.className = "stamp-badge badge-locked";
        badge.textContent = "🔒";
        badge.title = `Se desbloquea el ${day} de diciembre`;
        wrapper.appendChild(badge);
      }

      tile.addEventListener("click", () => handleDayClick(day, wrapper));
      dom.grid.appendChild(wrapper);
    }
  }

  function handleDayClick(day, wrapperEl) {
    if (!isDayUnlocked(day)) {
      playChime("locked");
      wrapperEl.classList.remove("is-shaking");
      void wrapperEl.offsetWidth; // Reiniciar animación
      wrapperEl.classList.add("is-shaking");

      const diff = getUnlockDate(day).getTime() - getReferenceNow().getTime();
      const baseMsg =
        config.mensajeBloqueado ||
        "¡Paciencia, mi amor! Esta sorpresita todavía está envuelta.";
      showToast(`${baseMsg} Se abre el ${day} de diciembre (faltan ${formatDuration(diff)}) 💕`);
      return;
    }

    openGiftModal(day);
  }

  // --- Modal del Regalo Diario ---
  function openGiftModal(day) {
    state.activeDay = day;
    state.carouselIndex = 0;

    const gift = getDayGift(day);
    const alreadyOpened = state.openedDays.has(day);

    dom.modalDayBadge.textContent = `Día ${day} • Diciembre ${config.anio}`;
    dom.modalTitle.textContent = gift.titulo || `Día ${day}`;
    updateModalNavButtons();

    dom.giftModal.hidden = false;
    document.body.style.overflow = "hidden";

    if (!alreadyOpened) {
      // Primera vez que abre este día: mostrar escena de sobre interactivo
      dom.unwrapStage.hidden = false;
      dom.giftContent.hidden = true;
      dom.giftContent.innerHTML = "";
    } else {
      dom.unwrapStage.hidden = true;
      dom.giftContent.hidden = false;
      renderGiftContent(day);
    }
  }

  function unwrapCurrentDay() {
    const day = state.activeDay;
    if (!day) return;

    state.openedDays.add(day);
    saveOpenedDays(state.openedDays);

    dom.unwrapStage.hidden = true;
    dom.giftContent.hidden = false;
    renderGiftContent(day);

    playChime("open");
    if (day === TOTAL_DAYS) {
      launchConfetti(140);
      setTimeout(() => launchConfetti(95), 480);
    } else {
      launchConfetti(85);
    }
    renderCalendarGrid();
    updateStatusBar();
  }

  function renderGiftContent(day) {
    const gift = getDayGift(day);
    dom.giftContent.innerHTML = "";

    if (!hasGiftContent(gift)) {
      const empty = document.createElement("div");
      empty.className = "empty-gift-card";
      empty.innerHTML = `
        <div class="empty-gift-icon">🎀</div>
        <h3 class="empty-gift-title">Envolviendo tu sorpresa...</h3>
        <p class="empty-gift-text">
          El regalito del Día ${day} se está terminando de preparar con muchísimo amor.
          Vuelve muy pronto para descubrirlo ♥
        </p>
      `;
      dom.giftContent.appendChild(empty);
      return;
    }

    // 1) Fotos (una sola o galería carrusel)
    const photos = [];
    if (gift.foto) photos.push(gift.foto);
    if (Array.isArray(gift.fotos)) {
      gift.fotos.forEach((src) => {
        if (src && !photos.includes(src)) photos.push(src);
      });
    }

    let phraseRenderedInFrame = false;

    if (photos.length > 0) {
      const frame = document.createElement("div");
      frame.className = "polaroid-frame";

      const mediaWrap = document.createElement("div");
      mediaWrap.className = "polaroid-media-wrap";

      const img = document.createElement("img");
      img.className = "polaroid-img";
      img.src = photos[state.carouselIndex] || photos[0];
      img.alt = gift.titulo || `Recuerdo del día ${day}`;
      img.addEventListener("click", () => openLightbox(img.src, gift.frase || gift.titulo || ""));

      const zoomHint = document.createElement("span");
      zoomHint.className = "zoom-hint";
      zoomHint.textContent = "🔍 Toca para ampliar";

      mediaWrap.appendChild(img);
      mediaWrap.appendChild(zoomHint);
      frame.appendChild(mediaWrap);

      if (photos.length > 1) {
        const controls = document.createElement("div");
        controls.className = "carousel-controls";

        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "carousel-btn";
        prevBtn.textContent = "← Foto anterior";

        const counter = document.createElement("span");
        counter.className = "carousel-counter";
        counter.textContent = `${state.carouselIndex + 1} / ${photos.length}`;

        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "carousel-btn";
        nextBtn.textContent = "Siguiente foto →";

        const updatePhoto = (delta) => {
          state.carouselIndex = (state.carouselIndex + delta + photos.length) % photos.length;
          img.src = photos[state.carouselIndex];
          counter.textContent = `${state.carouselIndex + 1} / ${photos.length}`;
        };

        prevBtn.addEventListener("click", () => updatePhoto(-1));
        nextBtn.addEventListener("click", () => updatePhoto(1));

        controls.append(prevBtn, counter, nextBtn);
        frame.appendChild(controls);
      }

      if (gift.frase) {
        const phraseEl = document.createElement("p");
        phraseEl.className = "gift-phrase";
        phraseEl.textContent = `“${gift.frase}”`;
        frame.appendChild(phraseEl);
        phraseRenderedInFrame = true;
      }

      dom.giftContent.appendChild(frame);
    }

    // 2) Video
    if (gift.video) {
      const videoFrame = document.createElement("div");
      videoFrame.className = "video-frame";

      const ribbon = document.createElement("div");
      ribbon.className = "video-ribbon";
      ribbon.textContent = "🎬 Recuerdo en video ♥";
      videoFrame.appendChild(ribbon);

      const playerWrap = document.createElement("div");
      playerWrap.className = "video-player-wrap";

      const video = document.createElement("video");
      video.className = "gift-video";
      video.src = gift.video.includes("#") ? gift.video : `${gift.video}#t=0.1`;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      playerWrap.appendChild(video);
      videoFrame.appendChild(playerWrap);

      if (gift.frase && !phraseRenderedInFrame) {
        const divider = document.createElement("div");
        divider.className = "video-heart-divider";
        divider.setAttribute("aria-hidden", "true");
        divider.textContent = "♥";
        videoFrame.appendChild(divider);

        const phraseEl = document.createElement("p");
        phraseEl.className = "gift-phrase";
        phraseEl.textContent = `“${gift.frase}”`;
        videoFrame.appendChild(phraseEl);
        phraseRenderedInFrame = true;
      }

      dom.giftContent.appendChild(videoFrame);
    }

    // 2.5) Tarjeta interactiva bonita para TikTok (se abre en la app)
    if (gift.tiktok && gift.tiktok.url) {
      const tkCard = document.createElement("a");
      tkCard.className = "tiktok-card";
      tkCard.href = gift.tiktok.url;
      tkCard.target = "_blank";
      tkCard.rel = "noopener noreferrer";

      const badge = document.createElement("span");
      badge.className = "tiktok-badge";
      badge.textContent = gift.tiktok.etiqueta || "🎬 Sorpresa especial • TikTok";

      const ring = document.createElement("div");
      ring.className = "tiktok-play-ring";
      ring.setAttribute("aria-hidden", "true");
      const playIcon = document.createElement("span");
      playIcon.className = "tiktok-play-icon";
      playIcon.textContent = "▶";
      ring.appendChild(playIcon);

      const title = document.createElement("h3");
      title.className = "tiktok-title";
      title.textContent = gift.tiktok.titulo || "Tengo un TikTok muy especial para ti ❤️";

      const cta = document.createElement("span");
      cta.className = "tiktok-cta";
      cta.textContent = gift.tiktok.boton || "✨ Toca aquí para verlo ✨";

      const hint = document.createElement("span");
      hint.className = "tiktok-hint";
      hint.textContent = gift.tiktok.subtitulo || "Se abrirá directo en tu app de TikTok 🎵";

      tkCard.append(badge, ring, title, cta, hint);
      tkCard.addEventListener("click", () => {
        playChime("heart");
        launchConfetti(35);
      });

      dom.giftContent.appendChild(tkCard);
    }

    // 3) Frase suelta (si no hubo foto ni video)
    if (gift.frase && !phraseRenderedInFrame) {
      const phraseOnly = document.createElement("p");
      phraseOnly.className = "gift-phrase gift-phrase-standalone";
      phraseOnly.textContent = `“${gift.frase}”`;
      dom.giftContent.appendChild(phraseOnly);
    }

    // 4) Carta romántica
    if (gift.carta) {
      const paper = document.createElement("article");
      paper.className = "letter-paper";

      if (gift.carta.saludo) {
        const greeting = document.createElement("h3");
        greeting.className = "letter-greeting";
        greeting.textContent = gift.carta.saludo;
        paper.appendChild(greeting);
      }

      const paragraphs = Array.isArray(gift.carta.texto)
        ? gift.carta.texto
        : typeof gift.carta.texto === "string"
          ? [gift.carta.texto]
          : [];

      paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.className = "letter-paragraph";
        p.textContent = text;
        paper.appendChild(p);
      });

      if (gift.carta.firma) {
        const sig = document.createElement("p");
        sig.className = "letter-signature";
        sig.textContent = gift.carta.firma;
        paper.appendChild(sig);
      }

      dom.giftContent.appendChild(paper);
    }

    // 4.5) Lista de deseos interactiva (módulo independiente por día)
    if (gift.checklist && Array.isArray(gift.checklist.items)) {
      renderInteractiveChecklist(day, gift.checklist);
    }

    // 5) Reproductor de Spotify incrustado opcional
    if (gift.spotifyEmbed) {
      const spWrap = document.createElement("div");
      spWrap.className = "spotify-embed-wrap";

      const spLabel = document.createElement("p");
      spLabel.className = "spotify-embed-label";
      spLabel.textContent = "🎧 Dale Play para recordar nuestras canciones:";
      spWrap.appendChild(spLabel);

      const iframe = document.createElement("iframe");
      iframe.className = "spotify-embed-iframe";
      iframe.src = gift.spotifyEmbed;
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      iframe.loading = "lazy";
      iframe.title = "Playlist de Spotify";
      spWrap.appendChild(iframe);

      dom.giftContent.appendChild(spWrap);
    }

    // 6) Canción especial opcional
    if (gift.cancion && gift.cancion.url) {
      const link = document.createElement("a");
      link.className = "song-link";
      link.href = gift.cancion.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `🎵 ${gift.cancion.titulo || "Escuchar nuestra canción"}`;
      dom.giftContent.appendChild(link);
    }
  }

  // --- Módulo independiente: Lista de deseos interactiva ---
  function renderInteractiveChecklist(day, cfg) {
    const storeKey = `adviento_checklist_${config.anio}_dia_${day}`;

    function loadChecklistState() {
      try {
        const raw = localStorage.getItem(storeKey);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          checked: Array.isArray(parsed.checked) ? parsed.checked : [],
          custom: Array.isArray(parsed.custom) ? parsed.custom : []
        };
      } catch {
        return { checked: [], custom: [] };
      }
    }

    function saveChecklistState(data) {
      try {
        localStorage.setItem(storeKey, JSON.stringify(data));
      } catch {
        // Ignorar si localStorage no está disponible
      }
    }

    const clState = loadChecklistState();

    const card = document.createElement("section");
    card.className = "checklist-card";
    card.setAttribute("aria-label", cfg.encabezado || "Lista de deseos");

    const top = document.createElement("div");
    top.className = "checklist-top";

    const heading = document.createElement("h3");
    heading.className = "checklist-heading";
    heading.textContent = cfg.encabezado || "Lista de deseos ✨";

    const counter = document.createElement("span");
    counter.className = "checklist-counter";

    top.append(heading, counter);

    const track = document.createElement("div");
    track.className = "checklist-progress-track";
    const fill = document.createElement("div");
    fill.className = "checklist-progress-fill";
    track.appendChild(fill);

    const listEl = document.createElement("ul");
    listEl.className = "checklist-items";

    const form = document.createElement("form");
    form.className = "checklist-add-form";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "checklist-input";
    input.maxLength = 90;
    input.placeholder = cfg.placeholder || "Agrega una nueva idea juntos...";
    input.setAttribute("aria-label", "Agregar una nueva idea a la lista");

    const addBtn = document.createElement("button");
    addBtn.type = "submit";
    addBtn.className = "checklist-add-btn";
    addBtn.textContent = "+ Agregar";

    form.append(input, addBtn);

    const footerBar = document.createElement("div");
    footerBar.className = "checklist-footer-bar";

    const note = document.createElement("span");
    note.className = "checklist-note";
    note.textContent = "Se guarda automáticamente en tu dispositivo ♥";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "checklist-copy-btn";
    copyBtn.textContent = "💌 Copiar lista";

    footerBar.append(note, copyBtn);

    card.append(top, track, listEl, form, footerBar);
    dom.giftContent.appendChild(card);

    function getAllEntries() {
      const base = cfg.items.map((text, idx) => ({
        id: `base_${idx}`,
        text,
        isCustom: false
      }));
      const custom = clState.custom.map((item) => ({
        id: item.id,
        text: item.text,
        isCustom: true
      }));
      return [...base, ...custom];
    }

    function renderItems() {
      const entries = getAllEntries();
      const checkedSet = new Set(clState.checked);
      const validCheckedCount = entries.filter((e) => checkedSet.has(e.id)).length;

      counter.textContent = `${validCheckedCount} / ${entries.length} cumplidos ♥`;
      fill.style.width = entries.length ? `${(validCheckedCount / entries.length) * 100}%` : "0%";

      listEl.innerHTML = "";
      entries.forEach((entry) => {
        const isChecked = checkedSet.has(entry.id);
        const li = document.createElement("li");
        li.className = `checklist-item${isChecked ? " is-checked" : ""}`;

        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "checklist-toggle";
        toggleBtn.setAttribute("aria-pressed", String(isChecked));

        const box = document.createElement("span");
        box.className = "checklist-box";
        box.textContent = isChecked ? "✓" : "";

        const textSpan = document.createElement("span");
        textSpan.className = "checklist-text";
        textSpan.textContent = entry.text;

        if (entry.isCustom) {
          const tag = document.createElement("span");
          tag.className = "checklist-custom-tag";
          tag.textContent = "Tu idea";
          textSpan.appendChild(tag);
        }

        toggleBtn.append(box, textSpan);
        toggleBtn.addEventListener("click", () => {
          const idx = clState.checked.indexOf(entry.id);
          if (idx === -1) {
            clState.checked.push(entry.id);
            playChime("heart");
            launchConfetti(26);
          } else {
            clState.checked.splice(idx, 1);
          }
          saveChecklistState(clState);
          renderItems();
        });

        li.appendChild(toggleBtn);

        if (entry.isCustom) {
          const delBtn = document.createElement("button");
          delBtn.type = "button";
          delBtn.className = "checklist-remove-btn";
          delBtn.title = "Quitar esta idea";
          delBtn.setAttribute("aria-label", `Quitar ${entry.text}`);
          delBtn.textContent = "✕";
          delBtn.addEventListener("click", () => {
            clState.custom = clState.custom.filter((c) => c.id !== entry.id);
            clState.checked = clState.checked.filter((id) => id !== entry.id);
            saveChecklistState(clState);
            renderItems();
          });
          li.appendChild(delBtn);
        }

        listEl.appendChild(li);
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      clState.custom.push({
        id: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        text: val
      });
      saveChecklistState(clState);
      input.value = "";
      playChime("heart");
      renderItems();
      showToast("✨ ¡Idea agregada a nuestra lista de deseos!");
    });

    copyBtn.addEventListener("click", async () => {
      const entries = getAllEntries();
      const checkedSet = new Set(clState.checked);
      const lines = [
        "✨ Nuestra Lista de Deseos ❤️",
        ...entries.map((e) => `${checkedSet.has(e.id) ? "✅" : "⬜"} ${e.text}`)
      ];
      const textOut = lines.join("\n");
      try {
        await navigator.clipboard.writeText(textOut);
        showToast("💌 ¡Lista copiada! Ya puedes pegarla y enviármela por WhatsApp ❤️");
      } catch {
        showToast("Tu lista quedó guardada aquí mismo ♥");
      }
    });

    renderItems();
  }

  function updateModalNavButtons() {
    const unlocked = getUnlockedDaysList();
    const idx = unlocked.indexOf(state.activeDay);
    dom.prevDayBtn.disabled = idx <= 0;
    dom.nextDayBtn.disabled = idx === -1 || idx >= unlocked.length - 1;
  }

  function navigateModalDay(delta) {
    const unlocked = getUnlockedDaysList();
    const idx = unlocked.indexOf(state.activeDay);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < unlocked.length) {
      openGiftModal(unlocked[nextIdx]);
    }
  }

  function closeGiftModal() {
    // Pausar cualquier video en reproducción
    dom.giftContent.querySelectorAll("video").forEach((v) => v.pause());
    dom.giftModal.hidden = true;
    document.body.style.overflow = "";
    state.activeDay = null;
  }

  // --- Modal Álbum "Mis Recuerdos" (ver todos los días anteriores) ---
  function openAlbumModal() {
    const unlocked = getUnlockedDaysList();
    dom.albumGrid.innerHTML = "";

    if (unlocked.length === 0) {
      const empty = document.createElement("div");
      empty.className = "album-empty";
      empty.textContent = "Todavía no inicia diciembre. ¡Muy pronto empezará tu primer regalo! 🎄❤️";
      dom.albumGrid.appendChild(empty);
    } else {
      unlocked.forEach((day) => {
        const gift = getDayGift(day);
        const opened = state.openedDays.has(day);
        const firstPhoto = gift.foto || (Array.isArray(gift.fotos) && gift.fotos[0]);

        const card = document.createElement("button");
        card.type = "button";
        card.className = "album-item";

        if (opened && firstPhoto) {
          const img = document.createElement("img");
          img.className = "album-thumb";
          img.src = firstPhoto;
          img.alt = gift.titulo || `Día ${day}`;
          card.appendChild(img);
        } else {
          const placeholder = document.createElement("div");
          placeholder.className = "album-thumb";
          placeholder.textContent = !opened
            ? "🎁"
            : gift.video || gift.tiktok
              ? "🎬"
              : gift.checklist
                ? "✅"
                : gift.carta
                  ? "💌"
                  : "✨";
          card.appendChild(placeholder);
        }

        const body = document.createElement("div");
        body.className = "album-item-body";

        const dayLabel = document.createElement("div");
        dayLabel.className = "album-item-day";
        dayLabel.textContent = `Día ${day} • ${opened ? "Abierto ♥" : "Sin abrir"}`;

        const title = document.createElement("div");
        title.className = "album-item-title";
        title.textContent = gift.titulo || `Día ${day}`;

        const snippet = document.createElement("div");
        snippet.className = "album-item-snippet";
        snippet.textContent = !opened
          ? "Toca para abrir tu sorpresa"
          : gift.frase ||
            (gift.carta && gift.carta.saludo) ||
            (gift.video ? "Video especial" : "Recuerdo especial");

        body.append(dayLabel, title, snippet);
        card.appendChild(body);

        card.addEventListener("click", () => {
          closeAlbumModal();
          openGiftModal(day);
        });

        dom.albumGrid.appendChild(card);
      });
    }

    dom.albumModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAlbumModal() {
    dom.albumModal.hidden = true;
    document.body.style.overflow = "";
  }

  // --- Lightbox ---
  function openLightbox(src, caption) {
    dom.lightboxImg.src = src;
    dom.lightboxCaption.textContent = caption ? `“${caption}”` : "";
    dom.lightbox.hidden = false;
  }

  function closeLightbox() {
    dom.lightbox.hidden = true;
    dom.lightboxImg.src = "";
  }

  // --- Eventos ---
  dom.unwrapBtn.addEventListener("click", unwrapCurrentDay);
  dom.modalCloseBtn.addEventListener("click", closeGiftModal);
  dom.giftModal.addEventListener("click", (e) => {
    if (e.target === dom.giftModal) closeGiftModal();
  });

  dom.prevDayBtn.addEventListener("click", () => navigateModalDay(-1));
  dom.nextDayBtn.addEventListener("click", () => navigateModalDay(1));

  dom.loveBtn.addEventListener("click", () => {
    playChime("heart");
    spawnFloatingHearts(dom.loveBtn);
    launchConfetti(28);
  });

  dom.openAlbumBtn.addEventListener("click", openAlbumModal);
  dom.albumCloseBtn.addEventListener("click", closeAlbumModal);
  dom.albumModal.addEventListener("click", (e) => {
    if (e.target === dom.albumModal) closeAlbumModal();
  });

  dom.lightboxCloseBtn.addEventListener("click", closeLightbox);
  dom.lightbox.addEventListener("click", (e) => {
    if (e.target === dom.lightbox) closeLightbox();
  });

  dom.toggleSnowBtn.addEventListener("click", () => {
    state.snowEnabled = !state.snowEnabled;
    dom.toggleSnowBtn.classList.toggle("active", state.snowEnabled);
  });

  dom.toggleSoundBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    dom.toggleSoundBtn.classList.toggle("active", state.soundEnabled);
    if (state.soundEnabled) playChime("heart");
  });

  dom.exitPreviewBtn.addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.search = "";
    window.location.href = url.toString();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!dom.lightbox.hidden) closeLightbox();
      else if (!dom.giftModal.hidden) closeGiftModal();
      else if (!dom.albumModal.hidden) closeAlbumModal();
    } else if (!dom.giftModal.hidden && dom.lightbox.hidden) {
      if (e.key === "ArrowLeft" && !dom.prevDayBtn.disabled) navigateModalDay(-1);
      if (e.key === "ArrowRight" && !dom.nextDayBtn.disabled) navigateModalDay(1);
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvases();
    initSnow();
  });

  // --- Inicialización ---
  initHeader();
  resizeCanvases();
  initSnow();
  animateSnow();
  renderCalendarGrid();
  updateStatusBar();

  // Actualizar cuenta regresiva cada segundo (y desbloquear automáticamente a medianoche)
  let lastUnlockedCount = getUnlockedDaysList().length;
  setInterval(() => {
    updateStatusBar();
    const currentUnlocked = getUnlockedDaysList().length;
    if (currentUnlocked !== lastUnlockedCount) {
      lastUnlockedCount = currentUnlocked;
      renderCalendarGrid();
    }
  }, 1000);
})();
