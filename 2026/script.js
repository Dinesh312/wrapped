// ============================================================================
// YOU & I WRAPPED 2026 — Interactive Story Engine, Lightbox & Confetti
// ============================================================================

(function () {
    const DATA = window.WRAPPED_2026_DATA;
    const stage = document.getElementById("slidesStage");
    const progressEl = document.getElementById("storyProgress");
    const chapterPill = document.getElementById("chapterPill");
    const slideCounter = document.getElementById("slideCounter");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const floatingShapes = document.getElementById("floatingShapes");

    // Music UI
    const soundPill = document.getElementById("soundPill");
    const musicToggleBtn = document.getElementById("musicToggleBtn");
    const trackSwitchBtn = document.getElementById("trackSwitchBtn");
    const musicLabel = document.getElementById("musicLabel");
    const soundtrack = new window.WrappedSoundtrack(DATA.meta.customAudioUrl);

    // Lightbox UI
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxVideo = document.getElementById("lightboxVideo");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let currentIndex = 0;
    let slideDefs = [];
    let slideEls = [];
    let progressSegs = [];
    let galleryPhotos = [];
    let galleryIndex = 0;
    let finaleConfettiFired = false;
    let musicPausedForVideo = false;

    const BLANK_PIXEL =
        "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    // ------------------------------------------------------------------------
    // Helpers
    // ------------------------------------------------------------------------
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function pad2(n) {
        return String(n).padStart(2, "0");
    }

    // ------------------------------------------------------------------------
    // Build All 13 Slides from WRAPPED_2026_DATA
    // ------------------------------------------------------------------------
    function buildSlideDefinitions() {
        const defs = [];

        // 1. Cover
        defs.push({
            theme: "theme-cover",
            pill: "COVER · 2026",
            html: `
                <div class="cover-card">
                    <div class="cover-edition reveal">${escapeHtml(DATA.meta.editionLabel)}</div>
                    <h1 class="cover-title reveal reveal-d1">
                        ${escapeHtml(DATA.cover.titleTop)}<br /><em>${escapeHtml(DATA.cover.titleBottom)}</em>
                    </h1>
                    <div class="cover-year-row reveal reveal-d2">
                        <span class="cover-year">${escapeHtml(DATA.cover.year)}</span>
                    </div>
                    <p class="cover-tagline reveal reveal-d2">${escapeHtml(DATA.cover.tagline)}</p>
                    <div class="sticker-row reveal reveal-d3">
                        ${DATA.cover.stickers
                            .map(
                                (s) =>
                                    `<span class="sticker sticker-${escapeHtml(s.color)}">${escapeHtml(s.text)}</span>`
                            )
                            .join("")}
                    </div>
                    <div class="preload-status reveal reveal-d3" id="preloadStatus" role="status" aria-live="polite">
                        <div class="preload-row">
                            <span class="preload-text" id="preloadText">Loading 2026 memories…</span>
                            <span class="preload-pct" id="preloadPct">0%</span>
                        </div>
                        <div class="preload-track">
                            <div class="preload-fill" id="preloadFill" style="width: 0%"></div>
                        </div>
                    </div>
                    <div class="reveal reveal-d4">
                        <button class="cta-btn" data-action="unwrap">
                            ${escapeHtml(DATA.cover.ctaLabel)} <span aria-hidden="true">→</span>
                        </button>
                        <div class="cover-hint">Tap anywhere, use arrow keys, or swipe · Soundtrack ready ♫</div>
                    </div>
                </div>
            `,
        });

        // 2. Opening Love Letter
        defs.push({
            theme: "theme-letter",
            pill: "OPENING NOTE",
            html: `
                <article class="stationery-card">
                    <div class="stationery-tape" aria-hidden="true"></div>
                    <div class="stationery-top reveal">
                        <span class="stationery-badge">${escapeHtml(DATA.openingLetter.badge)}</span>
                        <span class="stationery-stamp">${escapeHtml(DATA.openingLetter.dateStamp)}</span>
                    </div>
                    <h2 class="stationery-headline reveal reveal-d1">${escapeHtml(DATA.openingLetter.headline)}</h2>
                    <div class="stationery-body reveal reveal-d2">
                        ${DATA.openingLetter.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
                    </div>
                    <div class="stationery-sign reveal reveal-d3">— ${escapeHtml(DATA.openingLetter.signature)}</div>
                </article>
            `,
        });

        // 3. Bento Stats
        defs.push({
            theme: "theme-bento",
            pill: "BY THE NUMBERS",
            html: `
                <div class="section-header reveal">
                    <span class="section-kicker">${escapeHtml(DATA.bentoStats.badge)}</span>
                    <h2 class="section-title">${escapeHtml(DATA.bentoStats.headline)}</h2>
                </div>
                <div class="bento-stats-grid reveal reveal-d1">
                    ${DATA.bentoStats.cards
                        .map(
                            (c) => `
                        <div class="stat-card accent-${escapeHtml(c.accent)} ${c.size === "wide" ? "wide" : ""}">
                            <span class="stat-tag">${escapeHtml(c.tag)}</span>
                            <div class="stat-num">${escapeHtml(c.number)}</div>
                            <div>
                                <div class="stat-label">${escapeHtml(c.label)}</div>
                                <div class="stat-sub">${escapeHtml(c.sub)}</div>
                            </div>
                        </div>
                    `
                        )
                        .join("")}
                </div>
            `,
        });

        // 4. Our 2026 Color Aura
        defs.push({
            theme: "theme-aura",
            pill: "2026 AURA",
            html: `
                <div class="section-header reveal">
                    <span class="section-kicker">${escapeHtml(DATA.aura.badge)}</span>
                    <h2 class="section-title">${escapeHtml(DATA.aura.headline)}</h2>
                </div>
                <div class="aura-layout reveal reveal-d1">
                    <div class="aura-orb-card">
                        <div class="aura-orb" aria-hidden="true"></div>
                        <p class="aura-orb-summary">${escapeHtml(DATA.aura.summary)}</p>
                    </div>
                    <div class="aura-traits">
                        ${DATA.aura.traits
                            .map(
                                (t) => `
                            <div class="trait-pill">
                                <div class="trait-title">
                                    <span class="trait-dot dot-${escapeHtml(t.color)}"></span>
                                    ${escapeHtml(t.title)}
                                </div>
                                <div class="trait-desc">${escapeHtml(t.desc)}</div>
                            </div>
                        `
                            )
                            .join("")}
                    </div>
                </div>
            `,
        });

        // 5–16. Twelve Monthly Collage Slides (6 photos per month, season-matched palettes)
        DATA.collages.forEach((chapter, cIdx) => {
            const needsWrap =
                chapter.layout === "polaroid" ||
                chapter.layout === "postcard" ||
                chapter.layout === "gallery";

            const tilesHtml = chapter.photos
                .map((photo, pIdx) => {
                    const isVideo = photo.type === "video";
                    const thumbSrc = isVideo ? photo.poster || photo.src : photo.src;
                    const imgTag = `<img src="${BLANK_PIXEL}" data-src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(
                        photo.caption || `${chapter.month} Memory ${pIdx + 1}`
                    )}" decoding="async" />`;
                    const innerMedia = needsWrap
                        ? `<div class="img-wrap">${imgTag}</div>`
                        : imgTag;
                    const playBadge = isVideo
                        ? `<span class="video-play-badge" aria-label="Play video">▶</span>`
                        : "";
                    const captionHtml = photo.caption
                        ? `<figcaption class="tile-caption">${escapeHtml(photo.caption)}</figcaption>`
                        : "";
                    return `
                        <figure class="photo-tile${isVideo ? " is-video" : ""}" data-gallery="collage-${cIdx}" data-photo-index="${pIdx}">
                            ${innerMedia}
                            ${playBadge}
                            ${captionHtml}
                        </figure>
                    `;
                })
                .join("");

            const kickerLabel = chapter.season && chapter.month
                ? `${chapter.season} · ${chapter.month} · ${chapter.tag}`
                : `CHAPTER ${chapter.chapter} · ${chapter.tag}`;
            const pillLabel = chapter.season && chapter.month
                ? `${chapter.season} · ${chapter.month}`
                : `CHAPTER ${chapter.chapter} · ${chapter.tag}`;

            defs.push({
                theme: chapter.theme,
                pill: pillLabel,
                galleryKey: `collage-${cIdx}`,
                photos: chapter.photos,
                html: `
                    <div class="collage-shell">
                        <div class="collage-head reveal">
                            <span class="section-kicker">${escapeHtml(kickerLabel)}</span>
                            <h2 class="section-title">${escapeHtml(chapter.title)}</h2>
                            <p class="section-sub">${escapeHtml(chapter.subtitle)}</p>
                        </div>
                        <div class="layout-${escapeHtml(chapter.layout)} reveal reveal-d1">
                            ${tilesHtml}
                        </div>
                    </div>
                `,
            });
        });

        // 11. Honorable Mentions — Strict 5x5 Grid (25 photos)
        const hm = DATA.honorableMentions;
        defs.push({
            theme: "theme-honorable",
            pill: "HONORABLE MENTIONS · 5×5",
            galleryKey: "honorable",
            photos: hm.photos,
            html: `
                <div class="honorable-shell">
                    <div class="honorable-head reveal">
                        <span class="section-kicker">${escapeHtml(hm.badge)}</span>
                        <h2 class="section-title">${escapeHtml(hm.title)}</h2>
                        <p class="section-sub">${escapeHtml(hm.subtitle)}</p>
                    </div>
                    <div class="quilt-5x5 reveal reveal-d1">
                        ${hm.photos
                            .map((photo, idx) => {
                                const isVideo = photo.type === "video";
                                const thumbSrc = isVideo ? photo.poster || photo.src : photo.src;
                                const playBadge = isVideo
                                    ? `<span class="video-play-badge" aria-label="Play video">▶</span>`
                                    : "";
                                return `
                            <figure class="quilt-tile${isVideo ? " is-video" : ""}" data-gallery="honorable" data-photo-index="${idx}">
                                <img src="${BLANK_PIXEL}" data-src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(photo.caption)}" decoding="async" />
                                ${playBadge}
                                <span class="quilt-num">${pad2(idx + 1)}</span>
                            </figure>
                        `;
                            })
                            .join("")}
                    </div>
                </div>
            `,
        });

        // 12. Closing Letter
        defs.push({
            theme: "theme-closing",
            pill: "CLOSING NOTE",
            html: `
                <article class="stationery-card">
                    <div class="stationery-tape" aria-hidden="true"></div>
                    <div class="stationery-top reveal">
                        <span class="stationery-badge">${escapeHtml(DATA.closingLetter.badge)}</span>
                        <span class="stationery-stamp">WITH LOVE · 2026</span>
                    </div>
                    <h2 class="stationery-headline reveal reveal-d1">${escapeHtml(DATA.closingLetter.headline)}</h2>
                    <div class="stationery-body reveal reveal-d2">
                        ${DATA.closingLetter.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
                    </div>
                    <div class="stationery-ps reveal reveal-d3">${escapeHtml(DATA.closingLetter.postscript)}</div>
                </article>
            `,
        });

        // 13. Finale
        defs.push({
            theme: "theme-finale",
            pill: "HAPPY 2027!",
            isFinale: true,
            html: `
                <div class="finale-card">
                    <div class="finale-kicker reveal">${escapeHtml(DATA.finale.kicker)}</div>
                    <h1 class="finale-title reveal reveal-d1">${escapeHtml(DATA.finale.titleTop)}</h1>
                    <div class="finale-year reveal reveal-d2">${escapeHtml(DATA.finale.year)}</div>
                    <p class="finale-sub reveal reveal-d2">${escapeHtml(DATA.finale.subtitle)}</p>
                    <div class="finale-actions reveal reveal-d3">
                        <button class="cta-btn" data-action="confetti">
                            🎉 ${escapeHtml(DATA.finale.confettiLabel)}
                        </button>
                        <button class="cta-btn cta-btn-mint" data-action="replay">
                            ↻ ${escapeHtml(DATA.finale.replayLabel)}
                        </button>
                        <a class="cta-btn cta-btn-secondary" href="../2025/index.html" style="text-decoration:none;">
                            ${escapeHtml(DATA.finale.archiveLabel)} →
                        </a>
                    </div>
                </div>
            `,
        });

        return defs;
    }

    function renderSlides() {
        slideDefs = buildSlideDefinitions();
        stage.innerHTML = "";
        progressEl.innerHTML = "";

        slideDefs.forEach((def, idx) => {
            const section = document.createElement("section");
            section.className = "slide";
            section.dataset.index = String(idx);
            section.innerHTML = `<div class="slide-inner">${def.html}</div>`;
            stage.appendChild(section);

            const seg = document.createElement("button");
            seg.className = "progress-seg";
            seg.setAttribute("role", "tab");
            seg.setAttribute("aria-label", `Go to slide ${idx + 1}: ${def.pill}`);
            seg.addEventListener("click", (e) => {
                e.stopPropagation();
                goTo(idx);
            });
            progressEl.appendChild(seg);
        });

        slideEls = Array.from(stage.querySelectorAll(".slide"));
        progressSegs = Array.from(progressEl.querySelectorAll(".progress-seg"));
    }

    // ------------------------------------------------------------------------
    // Floating Colorful Geometric Paper Confetti (SVG, zero emoji hearts!)
    // ------------------------------------------------------------------------
    function populateFloatingShapes() {
        const colors = ["#ff5e5b", "#ffbe0b", "#06d6a0", "#3a86ff", "#ef476f", "#9b5de5"];
        const svgs = [
            (c) => `<svg width="20" height="20" viewBox="0 0 20 20"><polygon points="10,1 12.6,7.4 19,10 12.6,12.6 10,19 7.4,12.6 1,10 7.4,7.4" fill="${c}" stroke="#1e192b" stroke-width="1.2"/></svg>`,
            (c) => `<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="${c}" stroke="#1e192b" stroke-width="1.2"/></svg>`,
            (c) => `<svg width="18" height="18" viewBox="0 0 18 18"><rect x="3" y="3" width="12" height="12" rx="3" fill="${c}" stroke="#1e192b" stroke-width="1.2"/></svg>`,
            (c) => `<svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 3 C14 3 17 6 10 17 C3 6 6 3 10 3 Z" fill="${c}" stroke="#1e192b" stroke-width="1.2"/></svg>`,
        ];

        for (let i = 0; i < 16; i++) {
            const el = document.createElement("div");
            el.className = "float-shape";
            const color = colors[i % colors.length];
            el.innerHTML = svgs[i % svgs.length](color);
            el.style.left = `${(i * 6.3 + Math.random() * 4) % 98}%`;
            el.style.animationDuration = `${16 + Math.random() * 14}s`;
            el.style.animationDelay = `-${Math.random() * 20}s`;
            floatingShapes.appendChild(el);
        }
    }

    // ------------------------------------------------------------------------
    // Progressive Media Preloader & Per-Slide Priority Hydration
    // ------------------------------------------------------------------------
    let preloadTotal = 0;
    let preloadLoaded = 0;
    const settledImgs = new WeakSet();

    function updatePreloadUI() {
        const box = document.getElementById("preloadStatus");
        const textEl = document.getElementById("preloadText");
        const pctEl = document.getElementById("preloadPct");
        const fillEl = document.getElementById("preloadFill");
        if (!box || !textEl || !pctEl || !fillEl || preloadTotal === 0) return;

        const pct = Math.min(100, Math.round((preloadLoaded / preloadTotal) * 100));
        fillEl.style.width = `${pct}%`;
        pctEl.textContent = `${pct}%`;

        if (preloadLoaded >= preloadTotal) {
            box.classList.add("ready");
            textEl.textContent = `✓ All ${preloadTotal} memories ready to go!`;
        } else {
            textEl.textContent = `Loading memories (${preloadLoaded} / ${preloadTotal})…`;
        }
    }

    function loadMediaImg(img) {
        return new Promise((resolve) => {
            const markSettled = () => {
                if (!settledImgs.has(img)) {
                    settledImgs.add(img);
                    preloadLoaded++;
                    updatePreloadUI();
                }
                resolve();
            };

            const realSrc = img.dataset.src;
            if (!realSrc) {
                if (img.complete && img.naturalWidth > 0) {
                    img.classList.add("is-loaded");
                    markSettled();
                } else {
                    img.addEventListener("load", () => {
                        img.classList.add("is-loaded");
                        markSettled();
                    }, { once: true });
                    img.addEventListener("error", markSettled, { once: true });
                }
                return;
            }

            img.addEventListener("load", () => {
                img.classList.add("is-loaded");
                markSettled();
            }, { once: true });
            img.addEventListener("error", markSettled, { once: true });

            img.src = realSrc;
            img.removeAttribute("data-src");

            if (img.complete && img.naturalWidth > 0) {
                img.classList.add("is-loaded");
                markSettled();
            }
        });
    }

    function hydrateSlide(idx) {
        const el = slideEls[idx];
        if (!el || el.dataset.hydrated === "1") return;
        el.dataset.hydrated = "1";
        el.querySelectorAll("img[data-src]").forEach((img) => {
            loadMediaImg(img);
        });
    }

    function startBackgroundPreload() {
        const queue = Array.from(stage.querySelectorAll("img[data-src]"));
        preloadTotal = queue.length;
        preloadLoaded = 0;
        updatePreloadUI();
        if (preloadTotal === 0) return;

        const CONCURRENCY = 6;
        let cursor = 0;

        async function worker() {
            while (cursor < queue.length) {
                const img = queue[cursor++];
                if (settledImgs.has(img)) continue;
                await loadMediaImg(img);
            }
        }

        for (let i = 0; i < Math.min(CONCURRENCY, queue.length); i++) {
            worker();
        }
    }

    // ------------------------------------------------------------------------
    // Slide Navigation
    // ------------------------------------------------------------------------
    function goTo(newIndex) {
        if (newIndex < 0 || newIndex >= slideDefs.length) return;
        const prevIndex = currentIndex;
        currentIndex = newIndex;

        // Load current slide immediately, and warm up neighbors for instant flips
        hydrateSlide(currentIndex);
        hydrateSlide(currentIndex + 1);
        hydrateSlide(currentIndex - 1);

        slideEls.forEach((el, idx) => {
            el.classList.remove("active", "leaving-up");
            if (idx === currentIndex) {
                el.classList.add("active");
            } else if (idx === prevIndex && newIndex > prevIndex) {
                el.classList.add("leaving-up");
            }
        });

        progressSegs.forEach((seg, idx) => {
            seg.classList.toggle("done", idx < currentIndex);
            seg.classList.toggle("active", idx === currentIndex);
            seg.setAttribute("aria-selected", idx === currentIndex ? "true" : "false");
        });

        const def = slideDefs[currentIndex];
        document.body.className = def.theme;
        chapterPill.textContent = def.pill;
        slideCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(slideDefs.length)}`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === slideDefs.length - 1;

        if (def.isFinale && !finaleConfettiFired) {
            finaleConfettiFired = true;
            setTimeout(() => launchConfetti(110), 260);
        }
    }

    function nextSlide() {
        if (currentIndex < slideDefs.length - 1) goTo(currentIndex + 1);
    }

    function prevSlide() {
        if (currentIndex > 0) goTo(currentIndex - 1);
    }

    // ------------------------------------------------------------------------
    // Gallery Lightbox (Photos + Videos)
    // ------------------------------------------------------------------------
    function stopLightboxVideo() {
        if (!lightboxVideo) return;
        lightboxVideo.pause();
        lightboxVideo.removeAttribute("src");
        lightboxVideo.removeAttribute("poster");
        lightboxVideo.load();
        lightboxVideo.hidden = true;
    }

    function resumeMusicIfPausedForVideo() {
        if (musicPausedForVideo) {
            musicPausedForVideo = false;
            soundtrack
                .start()
                .then(() => updateSoundUI())
                .catch(() => {});
        }
    }

    function openLightbox(galleryKey, photoIdx) {
        const def = slideDefs.find((d) => d.galleryKey === galleryKey);
        if (!def || !def.photos || !def.photos.length) return;

        galleryPhotos = def.photos;
        galleryIndex = photoIdx;
        updateLightbox();
        lightbox.classList.add("open");
    }

    function updateLightbox() {
        const item = galleryPhotos[galleryIndex];
        if (!item) return;

        if (item.type === "video") {
            lightboxImg.hidden = true;
            lightboxImg.src = "";
            lightboxVideo.hidden = false;
            lightboxVideo.poster = item.poster || "";
            lightboxVideo.src = item.src;
            lightboxVideo.currentTime = 0;

            if (soundtrack.isPlaying) {
                soundtrack.stop();
                musicPausedForVideo = true;
                updateSoundUI();
            }
            lightboxVideo.play().catch(() => {});
        } else {
            stopLightboxVideo();
            resumeMusicIfPausedForVideo();
            lightboxImg.hidden = false;
            lightboxImg.src = item.src;
            lightboxImg.alt = item.caption || "Memory photo";
        }

        const label = item.caption
            ? item.type === "video"
                ? `🎬 ${item.caption}`
                : item.caption
            : "";
        lightboxCaption.textContent = label;
        lightboxCounter.textContent = `${galleryIndex + 1} / ${galleryPhotos.length}`;
    }

    function closeLightbox() {
        stopLightboxVideo();
        resumeMusicIfPausedForVideo();
        lightbox.classList.remove("open");
    }

    function stepLightbox(delta) {
        if (!galleryPhotos.length) return;
        galleryIndex = (galleryIndex + delta + galleryPhotos.length) % galleryPhotos.length;
        updateLightbox();
    }

    // ------------------------------------------------------------------------
    // Soundtrack Controls
    // ------------------------------------------------------------------------
    function updateSoundUI() {
        const track = soundtrack.getCurrentTrack();
        soundPill.classList.toggle("playing", soundtrack.isPlaying);
        musicLabel.textContent = soundtrack.isPlaying ? track.name : "Play Music";
    }

    async function startMusicIfIdle() {
        if (!soundtrack.isPlaying) {
            try {
                await soundtrack.start();
                updateSoundUI();
            } catch (err) {
                // Browser blocked autoplay until explicit user gesture
            }
        }
    }

    musicToggleBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        try {
            await soundtrack.toggle();
            updateSoundUI();
        } catch (err) {
            console.warn("Audio toggle error:", err);
        }
    });

    trackSwitchBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        soundtrack.nextTrack();
        if (!soundtrack.isPlaying) {
            try {
                await soundtrack.start();
            } catch (err) {
                // ignore
            }
        }
        updateSoundUI();
    });

    // ------------------------------------------------------------------------
    // Canvas Confetti Cannon
    // ------------------------------------------------------------------------
    const confettiCanvas = document.getElementById("confettiCanvas");
    const cCtx = confettiCanvas.getContext("2d");
    let confettiParticles = [];
    let confettiAnimId = null;

    function resizeConfetti() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }

    function launchConfetti(count = 95) {
        resizeConfetti();
        const palette = ["#ff5e5b", "#ffbe0b", "#06d6a0", "#3a86ff", "#ef476f", "#9b5de5"];
        for (let i = 0; i < count; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
            const speed = 7 + Math.random() * 11;
            confettiParticles.push({
                x: window.innerWidth * (0.2 + Math.random() * 0.6),
                y: window.innerHeight * 0.68,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - Math.random() * 4,
                w: 7 + Math.random() * 7,
                h: 5 + Math.random() * 6,
                color: palette[Math.floor(Math.random() * palette.length)],
                rot: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 0.25,
                life: 1,
            });
        }
        if (!confettiAnimId) animateConfetti();
    }

    function animateConfetti() {
        cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiParticles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.26;
            p.vx *= 0.99;
            p.rot += p.vRot;
            p.life -= 0.008;

            cCtx.save();
            cCtx.globalAlpha = Math.max(p.life, 0);
            cCtx.translate(p.x, p.y);
            cCtx.rotate(p.rot);
            cCtx.fillStyle = p.color;
            cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            cCtx.restore();
        });

        confettiParticles = confettiParticles.filter(
            (p) => p.life > 0 && p.y < confettiCanvas.height + 40
        );

        if (confettiParticles.length > 0) {
            confettiAnimId = requestAnimationFrame(animateConfetti);
        } else {
            confettiAnimId = null;
            cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
    }

    // ------------------------------------------------------------------------
    // Event Wiring
    // ------------------------------------------------------------------------
    stage.addEventListener("click", (e) => {
        // Photo tile click -> open gallery lightbox
        const tile = e.target.closest("[data-gallery]");
        if (tile) {
            e.stopPropagation();
            openLightbox(tile.dataset.gallery, Number(tile.dataset.photoIndex));
            return;
        }

        // Action buttons
        const actionBtn = e.target.closest("[data-action]");
        if (actionBtn) {
            e.stopPropagation();
            const action = actionBtn.dataset.action;
            if (action === "unwrap") {
                startMusicIfIdle();
                nextSlide();
            } else if (action === "replay") {
                finaleConfettiFired = false;
                goTo(0);
            } else if (action === "confetti") {
                launchConfetti(120);
            }
            return;
        }

        // Ignore links & buttons
        if (e.target.closest("a, button")) return;

        // Tap anywhere on slide advances
        nextSlide();
    });

    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        prevSlide();
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nextSlide();
    });

    lightboxClose.addEventListener("click", (e) => {
        e.stopPropagation();
        closeLightbox();
    });
    lightboxPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        stepLightbox(-1);
    });
    lightboxNext.addEventListener("click", (e) => {
        e.stopPropagation();
        stepLightbox(1);
    });
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (lightbox.classList.contains("open")) {
            if (e.key === "Escape") closeLightbox();
            else if (e.key === "ArrowRight") stepLightbox(1);
            else if (e.key === "ArrowLeft") stepLightbox(-1);
            return;
        }

        if (e.key === "ArrowRight" || e.key === " ") {
            e.preventDefault();
            nextSlide();
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            prevSlide();
        } else if (e.key === "Home") {
            e.preventDefault();
            goTo(0);
        } else if (e.key === "End") {
            e.preventDefault();
            goTo(slideDefs.length - 1);
        }
    });

    // Touch swipe support
    let touchStartX = 0;
    document.addEventListener(
        "touchstart",
        (e) => {
            touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
    );
    document.addEventListener(
        "touchend",
        (e) => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) < 50) return;
            if (lightbox.classList.contains("open")) {
                stepLightbox(diff > 0 ? 1 : -1);
            } else if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        },
        { passive: true }
    );

    window.addEventListener("resize", resizeConfetti);

    // ------------------------------------------------------------------------
    // Boot
    // ------------------------------------------------------------------------
    renderSlides();
    populateFloatingShapes();
    resizeConfetti();
    startBackgroundPreload();
    goTo(0);
})();
