(function () {
  "use strict";

  var RT = window.__SITE_RUNTIME__ || {};
  var GALLERY = RT.GALLERY || [];
  var NOTES = RT.NOTES || [];
  var USES = RT.USES || { zh: [], en: [] };
  var PROJECTS = RT.PROJECTS || {};
  var UI = RT.UI || {};
  var STANDALONE = Boolean(RT.STANDALONE);

  if (STANDALONE) {
    var iconLink = document.querySelector('link[rel="icon"]');
    var avatarUri = iconLink ? iconLink.getAttribute("href") : "";
    if (avatarUri) {
      document.querySelectorAll("img[data-avatar]").forEach(function (img) {
        img.src = avatarUri;
      });
    }
  }

  var initialDomLang = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  var lang = initialDomLang;
  var urlLang = null;
  try {
    urlLang = new URLSearchParams(window.location.search).get("lang");
  } catch (e) {}
  if (urlLang === "en" || urlLang === "zh") {
    lang = urlLang;
  } else if (STANDALONE) {
    try {
      var saved = window.localStorage.getItem("dk-lang");
      if (saved === "en" || saved === "zh") lang = saved;
    } catch (e) {}
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = true;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    done(ok);
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { done(true); },
        function () { fallbackCopy(text, done); }
      );
    } else {
      fallbackCopy(text, done);
    }
  }

  /* ---------- Focus & inert trap helpers ---------- */
  var bgContainers = Array.prototype.slice.call(
    document.querySelectorAll(".skip-link, nav, header, .stats, main, footer, #mobileMenu")
  );
  function setBackgroundInert(on) {
    var flag = Boolean(on);
    bgContainers.forEach(function (el) {
      el.inert = flag;
      if (flag) el.setAttribute("inert", "");
      else el.removeAttribute("inert");
    });
  }

  /* ---------- Mobile menu refs (needed by applyLang) ---------- */
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? UI[lang].closeMenu : UI[lang].openMenu);
    menu.classList.toggle("open", open);
  }

  /* ---------- i18n ---------- */
  var i18nEls = document.querySelectorAll("[data-en]");
  i18nEls.forEach(function (el) {
    if (!el.hasAttribute("data-zh")) el.setAttribute("data-zh", el.innerHTML);
  });
  var ariaEls = document.querySelectorAll("[data-en-aria]");
  ariaEls.forEach(function (el) {
    if (!el.hasAttribute("data-zh-aria")) el.setAttribute("data-zh-aria", el.getAttribute("aria-label") || "");
  });

  /* ---------- Gallery stage + lightbox ---------- */
  var galIdx = 0;
  var lbOpen = false;
  var stageView = document.getElementById("stageView");
  var stageImg = document.getElementById("stageImg");
  var stageZoomBtn = document.getElementById("stageZoomBtn");
  var stageTitle = document.getElementById("stageTitle");
  var stageDesc = document.getElementById("stageDesc");
  var stageCount = document.getElementById("stageCount");
  var thumbsEl = document.getElementById("stageThumbs");
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbView = document.getElementById("lbView");
  var lbTitle = document.getElementById("lbTitle");
  var lbDesc = document.getElementById("lbDesc");
  var lbCount = document.getElementById("lbCount");
  var phoneTrio = document.getElementById("phoneTrio");

  if (phoneTrio) {
    phoneTrio.innerHTML = GALLERY.map(function (g, i) {
      if (g.fit !== "phone") return "";
      var label = g[lang] && g[lang].t ? esc(g[lang].t) : "";
      return [g.src].concat(g.extraSrcs || []).map(function (src) {
        return '<button type="button" class="phone-frame" data-phone-idx="' + i + '" aria-label="' + label + '">' +
          '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async"></button>';
      }).join("");
    }).join("");
  }

  var phoneThumb = document.getElementById("phoneProgressThumb");
  var suppressStageClick = false;
  var phoneScrollTimer = null;
  var phoneFrames = phoneTrio ? Array.prototype.slice.call(phoneTrio.querySelectorAll(".phone-frame")) : [];
  var phoneMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var phonePaintRaf = 0;
  var phoneAnimRaf = 0;
  var phoneAnimKind = null;
  var wheelTarget = null;
  var dragState = null;

  function clampPhoneLeft(v) {
    var max = Math.max(0, phoneTrio.scrollWidth - phoneTrio.clientWidth);
    return Math.min(max, Math.max(0, v));
  }
  function phoneFrameTarget(f) {
    return clampPhoneLeft(f.offsetLeft - (phoneTrio.clientWidth - f.offsetWidth) / 2);
  }
  function nearestPhoneFrame() {
    var best = null;
    var bestDist = Infinity;
    phoneFrames.forEach(function (f) {
      var t = phoneFrameTarget(f);
      var d = Math.abs(phoneTrio.scrollLeft - t);
      if (d < bestDist) {
        bestDist = d;
        best = { frame: f, target: t, dist: d, idx: Number(f.getAttribute("data-phone-idx")) };
      }
    });
    return best;
  }

  /* Continuous paint: progress, edge fades and per-phone highlight all track
     scrollLeft directly (no .active jump), throttled to animation frames. */
  function paintPhoneScroll() {
    if (!phoneFrames.length || !phoneTrio || !stageView) return;
    var max = Math.max(0, phoneTrio.scrollWidth - phoneTrio.clientWidth);
    var left = phoneTrio.scrollLeft;
    var frac = max > 0 ? Math.min(1, Math.max(0, left / max)) : 0;
    stageView.classList.toggle("phone-static", max <= 0);
    if (phoneThumb) phoneThumb.style.transform = "translateX(" + (frac * 194) + "%)";
    stageView.style.setProperty("--phone-fade-l", Math.min(1, Math.max(0, left / 48)).toFixed(3));
    stageView.style.setProperty("--phone-fade-r", Math.min(1, Math.max(0, (max - left) / 48)).toFixed(3));
    var targets = phoneFrames.map(phoneFrameTarget);
    var spacing = phoneFrames.length > 1 ? (targets[targets.length - 1] - targets[0]) / (phoneFrames.length - 1) : 160;
    var denom = Math.min(220, Math.max(84, spacing * 2.2));
    var lift = window.innerWidth <= 734 ? 3 : 5;
    phoneFrames.forEach(function (f, k) {
      var t = Math.min(1, Math.max(0, 1 - Math.abs(left - targets[k]) / denom));
      var e = t * t * (3 - 2 * t);
      f.style.setProperty("--pf-op", (0.52 + 0.48 * e).toFixed(3));
      f.style.setProperty("--pf-ty", (-lift * e).toFixed(2) + "px");
      f.style.setProperty("--pf-sc", (0.965 + 0.035 * e).toFixed(4));
    });
  }
  function requestPhonePaint() {
    if (phonePaintRaf) return;
    phonePaintRaf = requestAnimationFrame(function () {
      phonePaintRaf = 0;
      paintPhoneScroll();
    });
  }
  function stopPhoneAnim(restoreSnap) {
    if (phoneAnimRaf) cancelAnimationFrame(phoneAnimRaf);
    phoneAnimRaf = 0;
    phoneAnimKind = null;
    if (restoreSnap && phoneTrio) phoneTrio.style.scrollSnapType = "";
  }
  function animatePhoneTo(target, duration, kind) {
    if (!phoneTrio) return;
    target = clampPhoneLeft(target);
    var start = phoneTrio.scrollLeft;
    var dist = target - start;
    stopPhoneAnim(false);
    wheelTarget = null;
    if (Math.abs(dist) < 1 || phoneMq.matches) {
      phoneTrio.scrollLeft = target;
      phoneTrio.style.scrollSnapType = "";
      paintPhoneScroll();
      return;
    }
    phoneAnimKind = kind || "program";
    phoneTrio.style.scrollSnapType = "none";
    var dur = duration || Math.round(Math.min(780, Math.max(600, 540 + Math.abs(dist) * 0.6)));
    var t0 = null;
    function step(now) {
      if (t0 === null) t0 = now;
      var t = Math.min(1, (now - t0) / dur);
      phoneTrio.scrollLeft = start + dist * (1 - Math.pow(1 - t, 3));
      paintPhoneScroll();
      if (t < 1) {
        phoneAnimRaf = requestAnimationFrame(step);
      } else {
        phoneAnimRaf = 0;
        phoneAnimKind = null;
        phoneTrio.style.scrollSnapType = "";
        paintPhoneScroll();
      }
    }
    phoneAnimRaf = requestAnimationFrame(step);
  }
  function settlePhoneScroll() {
    if (!phoneTrio) return;
    var near = nearestPhoneFrame();
    if (!near) {
      phoneTrio.style.scrollSnapType = "";
      return;
    }
    var targets = phoneFrames.map(phoneFrameTarget);
    var spacing = phoneFrames.length > 1 ? (targets[targets.length - 1] - targets[0]) / (phoneFrames.length - 1) : 160;
    var threshold = Math.min(72, Math.max(10, spacing * 0.34));
    if (near.dist <= threshold) {
      animatePhoneTo(near.target, Math.round(Math.min(420, Math.max(240, 180 + near.dist * 1.8))), "settle");
    } else {
      phoneTrio.style.scrollSnapType = "";
      paintPhoneScroll();
    }
  }
  function scheduleCaptionSync() {
    if (!GALLERY[galIdx] || GALLERY[galIdx].fit !== "phone" || phoneAnimKind === "program") return;
    clearTimeout(phoneScrollTimer);
    phoneScrollTimer = setTimeout(function () {
      if (!GALLERY[galIdx] || GALLERY[galIdx].fit !== "phone" || phoneAnimKind === "program") return;
      var near = nearestPhoneFrame();
      if (near && near.idx !== galIdx) {
        galIdx = near.idx;
        renderGallery(true);
      }
    }, 180);
  }

  if (phoneTrio) {
    phoneTrio.addEventListener("scroll", function () {
      requestPhonePaint();
      scheduleCaptionSync();
    }, { passive: true });
    window.addEventListener("resize", requestPhonePaint);

    phoneTrio.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse") {
        stopPhoneAnim(true);
        wheelTarget = null;
        return;
      }
      stopPhoneAnim(true);
      wheelTarget = null;
      dragState = {
        id: e.pointerId,
        x: e.clientX,
        left: phoneTrio.scrollLeft,
        moved: false,
        vel: 0,
        lastT: performance.now(),
        samples: [{ x: e.clientX, t: performance.now() }]
      };
    });
    phoneTrio.addEventListener("pointermove", function (e) {
      if (!dragState || e.pointerId !== dragState.id) return;
      var dx = e.clientX - dragState.x;
      if (!dragState.moved && Math.abs(dx) <= 6) return;
      if (!dragState.moved) {
        dragState.moved = true;
        phoneTrio.style.scrollSnapType = "none";
        if (stageView) stageView.classList.add("dragging");
        try { phoneTrio.setPointerCapture(e.pointerId); } catch (err) {}
      }
      phoneTrio.scrollLeft = clampPhoneLeft(dragState.left - dx);
      paintPhoneScroll();
      var now = performance.now();
      dragState.lastT = now;
      dragState.samples.push({ x: e.clientX, t: now });
      while (dragState.samples.length > 2 && now - dragState.samples[0].t > 120) dragState.samples.shift();
      var s0 = dragState.samples[0];
      var dt = now - s0.t;
      if (dt > 16) {
        var v = -(e.clientX - s0.x) / dt * 1000;
        dragState.vel = dragState.vel * 0.65 + v * 0.35;
      }
    });

    function startInertia(vel) {
      wheelTarget = null;
      if (phoneMq.matches || Math.abs(vel) < 40) {
        settlePhoneScroll();
        return;
      }
      stopPhoneAnim(false);
      phoneAnimKind = "inertia";
      phoneTrio.style.scrollSnapType = "none";
      var last = performance.now();
      var v = vel;
      function step(now) {
        var dt = Math.min(50, now - last);
        last = now;
        v *= Math.exp(-dt / 300);
        var next = phoneTrio.scrollLeft + v * dt / 1000;
        var clamped = clampPhoneLeft(next);
        phoneTrio.scrollLeft = clamped;
        paintPhoneScroll();
        if (clamped !== next || Math.abs(v) < 32) {
          phoneAnimRaf = 0;
          phoneAnimKind = null;
          settlePhoneScroll();
          return;
        }
        phoneAnimRaf = requestAnimationFrame(step);
      }
      phoneAnimRaf = requestAnimationFrame(step);
    }

    function endDrag(e, cancelled) {
      if (!dragState || (e && e.pointerId !== dragState.id)) return;
      var wasMoved = dragState.moved;
      var vel = performance.now() - dragState.lastT > 90 ? 0 : dragState.vel;
      dragState = null;
      if (stageView) stageView.classList.remove("dragging");
      if (!wasMoved) return;
      suppressStageClick = true;
      setTimeout(function () { suppressStageClick = false; }, 80);
      if (cancelled) settlePhoneScroll();
      else startInertia(vel);
    }
    phoneTrio.addEventListener("pointerup", function (e) { endDrag(e, false); });
    phoneTrio.addEventListener("pointercancel", function (e) { endDrag(e, true); });

    function startWheelAnim() {
      if (phoneAnimKind === "wheel") return;
      stopPhoneAnim(false);
      phoneAnimKind = "wheel";
      phoneTrio.style.scrollSnapType = "none";
      var last = performance.now();
      function step(now) {
        var dt = Math.min(50, now - last);
        last = now;
        var cur = phoneTrio.scrollLeft;
        var diff = wheelTarget - cur;
        if (Math.abs(diff) < 0.6) {
          phoneTrio.scrollLeft = wheelTarget;
          paintPhoneScroll();
          phoneAnimRaf = 0;
          phoneAnimKind = null;
          wheelTarget = null;
          settlePhoneScroll();
          return;
        }
        phoneTrio.scrollLeft = cur + diff * (1 - Math.exp(-dt / 85));
        paintPhoneScroll();
        phoneAnimRaf = requestAnimationFrame(step);
      }
      phoneAnimRaf = requestAnimationFrame(step);
    }
    phoneTrio.addEventListener("wheel", function (e) {
      var horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!horizontal) return;
      e.preventDefault();
      var delta = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) delta *= 18;
      else if (e.deltaMode === 2) delta *= phoneTrio.clientWidth;
      delta = Math.max(-280, Math.min(280, delta));
      if (phoneMq.matches) {
        stopPhoneAnim(true);
        wheelTarget = null;
        phoneTrio.scrollLeft = clampPhoneLeft(phoneTrio.scrollLeft + delta);
        paintPhoneScroll();
        return;
      }
      if (phoneAnimKind !== "wheel" || wheelTarget === null) wheelTarget = phoneTrio.scrollLeft;
      wheelTarget = clampPhoneLeft(wheelTarget + delta);
      startWheelAnim();
    }, { passive: false });
  }

  /* ---------- Thumbnails (init once, reuse DOM) ---------- */
  var thumbBtns = [];
  function initThumbs() {
    if (!thumbsEl) return;
    thumbsEl.innerHTML = GALLERY.map(function (g, i) {
      var label = g[lang] && g[lang].t ? esc(g[lang].t) : "";
      return '<button type="button" data-thumb="' + i + '"' +
        (g.fit === "phone" ? ' class="thumb-phone"' : "") +
        ' aria-current="' + (i === galIdx ? "true" : "false") + '"' +
        ' aria-label="' + label + '">' +
        '<img src="' + esc(g.src) + '" alt="" loading="lazy" decoding="async"></button>';
    }).join("");
    thumbBtns = Array.prototype.slice.call(thumbsEl.querySelectorAll("[data-thumb]"));
  }
  if (thumbsEl) {
    thumbsEl.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-thumb]") : null;
      if (!btn) return;
      galIdx = Number(btn.getAttribute("data-thumb"));
      renderGallery();
    });
  }
  function updateThumbLabels() {
    thumbBtns.forEach(function (btn, i) {
      if (GALLERY[i] && GALLERY[i][lang]) {
        btn.setAttribute("aria-label", GALLERY[i][lang].t);
      }
    });
  }
  function updatePhoneFrameLabels() {
    phoneFrames.forEach(function (f) {
      var idx = Number(f.getAttribute("data-phone-idx"));
      if (GALLERY[idx] && GALLERY[idx][lang]) {
        f.setAttribute("aria-label", GALLERY[idx][lang].t);
      }
    });
  }

  var stageShownIdx = -1;
  var stageRenderToken = 0;
  function preloadGalleryNeighbors() {
    [-1, 1].forEach(function (d) {
      var n = GALLERY[(galIdx + d + GALLERY.length) % GALLERY.length];
      if (n) { [n.src].concat(n.extraSrcs || []).forEach(function (src) { var im = new Image(); im.src = src; }); }
    });
  }
  function renderGallery(keepPhoneScroll) {
    if (!GALLERY.length || !stageView) return;
    var item = GALLERY[galIdx];
    var c = item[lang];
    var token = ++stageRenderToken;
    var animate = stageShownIdx !== -1 && stageShownIdx !== galIdx && !phoneMq.matches;
    stageView.className = "stage-view" + (item.fit ? " " + item.fit : "");
    if (dragState && dragState.moved) stageView.classList.add("dragging");
    if (item.fit === "phone") {
      if (animate && phoneTrio) {
        phoneTrio.classList.remove("trio-in");
        void phoneTrio.offsetWidth;
        phoneTrio.classList.add("trio-in");
      }
    } else if (stageImg) {
      var applyImg = function () {
        if (token !== stageRenderToken) return;
        if (animate && stageImg.getAttribute("src") && stageImg.src !== item.src) {
          var layer = document.createElement("img");
          layer.className = "stage-fade-layer";
          layer.src = stageImg.src;
          layer.alt = "";
          layer.setAttribute("aria-hidden", "true");
          stageView.appendChild(layer);
          stageImg.src = item.src;
          stageImg.alt = c.t;
          requestAnimationFrame(function () {
            requestAnimationFrame(function () { layer.classList.add("fading"); });
          });
          setTimeout(function () { layer.remove(); }, 500);
        } else {
          stageImg.src = item.src;
          stageImg.alt = c.t;
        }
      };
      if (animate) {
        var pre = new Image();
        pre.src = item.src;
        if (pre.decode) pre.decode().then(applyImg, applyImg);
        else applyImg();
      } else {
        applyImg();
      }
    }
    if (animate && stageTitle && stageDesc) {
      stageTitle.classList.add("cap-fading");
      stageDesc.classList.add("cap-fading");
      setTimeout(function () {
        if (token !== stageRenderToken) return;
        stageTitle.textContent = c.t;
        stageDesc.textContent = c.d;
        stageTitle.classList.remove("cap-fading");
        stageDesc.classList.remove("cap-fading");
      }, 180);
    } else {
      if (stageTitle) stageTitle.textContent = c.t;
      if (stageDesc) stageDesc.textContent = c.d;
    }
    if (stageCount) stageCount.textContent = (galIdx + 1) + " / " + GALLERY.length;
    stageShownIdx = galIdx;
    preloadGalleryNeighbors();
    var activeFrames = [];
    phoneFrames.forEach(function (f) {
      var on = Number(f.getAttribute("data-phone-idx")) === galIdx;
      f.classList.toggle("active", on);
      f.setAttribute("aria-pressed", on ? "true" : "false");
      var img = f.querySelector("img");
      if (img) img.alt = on ? c.t : "";
      if (on) activeFrames.push(f);
    });
    if (item.fit === "phone") {
      if (!keepPhoneScroll && activeFrames.length) {
        var frames = activeFrames;
        var idx = galIdx;
        requestAnimationFrame(function () {
          if (GALLERY[galIdx] && GALLERY[galIdx].fit === "phone" && galIdx === idx) {
            var first = frames[0];
            var last = frames[frames.length - 1];
            var pairLeft = (first.offsetLeft + last.offsetLeft + last.offsetWidth - phoneTrio.clientWidth) / 2;
            animatePhoneTo(clampPhoneLeft(pairLeft));
          }
        });
      }
      requestPhonePaint();
    } else {
      stopPhoneAnim(true);
      wheelTarget = null;
    }
    thumbBtns.forEach(function (btn, i) {
      var on = i === galIdx;
      btn.setAttribute("aria-current", on ? "true" : "false");
      btn.classList.toggle("active", on);
    });
  }

  function stepGallery(d) {
    if (!GALLERY.length) return;
    galIdx = (galIdx + d + GALLERY.length) % GALLERY.length;
    renderGallery();
    if (lbOpen) renderLightbox();
    syncTimelineToggle();
  }

  var stagePrevBtn = document.getElementById("stagePrev");
  var stageNextBtn = document.getElementById("stageNext");
  if (stagePrevBtn) stagePrevBtn.addEventListener("click", function () { stepGallery(-1); });
  if (stageNextBtn) stageNextBtn.addEventListener("click", function () { stepGallery(1); });

  var lbLastFocus = null;
  function renderLightbox() {
    if (!GALLERY.length) return;
    var item = GALLERY[galIdx];
    var c = item[lang];
    var lbSrcs = [item.src].concat(item.extraSrcs || []);
    lbView.className = "lb-view" + (item.fit === "phone" ? " phone" : "") + (lbSrcs.length > 1 ? " pair" : "");
    lbImg.src = item.src;
    lbImg.alt = c.t;
    var lbImg2 = document.getElementById("lbImg2");
    if (lbSrcs.length > 1) {
      if (!lbImg2) {
        lbImg2 = document.createElement("img");
        lbImg2.id = "lbImg2";
        lbImg2.decoding = "async";
        lbView.appendChild(lbImg2);
      }
      lbImg2.src = lbSrcs[1];
      lbImg2.alt = c.t;
      lbImg2.hidden = false;
    } else if (lbImg2) {
      lbImg2.hidden = true;
      lbImg2.removeAttribute("src");
    }
    lbTitle.textContent = c.t;
    lbDesc.textContent = c.d;
    lbCount.textContent = (galIdx + 1) + " / " + GALLERY.length;
  }
  function openLightbox(triggerEl) {
    lbLastFocus = triggerEl || document.activeElement;
    lbOpen = true;
    renderLightbox();
    lb.hidden = false;
    lb.classList.add("open");
    document.body.classList.add("lock");
    setBackgroundInert(true);
    document.getElementById("lbClose").focus();
  }
  function closeLightbox() {
    lbOpen = false;
    lb.hidden = true;
    lb.classList.remove("open");
    if (!sheetState) {
      document.body.classList.remove("lock");
      setBackgroundInert(false);
    }
    if (lbLastFocus && typeof lbLastFocus.focus === "function") {
      lbLastFocus.focus();
    }
    lbLastFocus = null;
  }

  if (stageImg) {
    stageImg.addEventListener("click", function () {
      if (suppressStageClick) return;
      if (GALLERY[galIdx] && GALLERY[galIdx].fit !== "phone") {
        openLightbox(stageZoomBtn || stageImg);
      }
    });
  }
  if (stageZoomBtn) {
    stageZoomBtn.addEventListener("click", function () {
      openLightbox(stageZoomBtn);
    });
  }
  if (phoneTrio) {
    phoneTrio.addEventListener("click", function (e) {
      if (suppressStageClick) return;
      var frame = e.target && e.target.closest ? e.target.closest(".phone-frame") : null;
      if (!frame) return;
      var idx = Number(frame.getAttribute("data-phone-idx"));
      if (idx !== galIdx) {
        galIdx = idx;
        renderGallery();
      } else {
        openLightbox(frame);
      }
    });
  }

  var lbCloseBtn = document.getElementById("lbClose");
  var lbPrevBtn = document.getElementById("lbPrev");
  var lbNextBtn = document.getElementById("lbNext");
  if (lbCloseBtn) lbCloseBtn.addEventListener("click", closeLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener("click", function () { stepGallery(-1); });
  if (lbNextBtn) lbNextBtn.addEventListener("click", function () { stepGallery(1); });
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  if (lbView) {
    var lbTouchActive = false;
    var lbTouchX = 0;
    var lbTouchY = 0;
    lbView.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) {
        lbTouchActive = false;
        return;
      }
      lbTouchActive = true;
      lbTouchX = e.touches[0].clientX;
      lbTouchY = e.touches[0].clientY;
    }, { passive: true });
    lbView.addEventListener("touchend", function (e) {
      if (!lbTouchActive || !e.changedTouches || e.changedTouches.length !== 1) {
        lbTouchActive = false;
        return;
      }
      var dx = e.changedTouches[0].clientX - lbTouchX;
      var dy = e.changedTouches[0].clientY - lbTouchY;
      lbTouchActive = false;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        stepGallery(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* ---------- Notes & Uses ---------- */
  function renderNotes() {
    var grid = document.getElementById("notesGrid");
    if (!grid) return;
    grid.innerHTML = NOTES.map(function (n) {
      var c = n[lang];
      return '<article class="note"><span class="tag">' + esc(c.tag) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.excerpt) + '</p>' +
        '<div class="meta"><span>' + esc(n.date) + ' · ' + esc(c.read) + '</span>' +
        '<button type="button" class="more" data-open-note="' + esc(n.id) + '">' + esc(UI[lang].readNote) + '<span class="chev"></span></button></div></article>';
    }).join("");
  }
  function renderUses() {
    var grid = document.getElementById("usesGrid");
    if (!grid) return;
    grid.innerHTML = (USES[lang] || []).map(function (g) {
      return '<div class="use"><h3>' + esc(g.title) + '</h3><dl>' + g.rows.map(function (r) {
        return '<div class="row"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
      }).join("") + '</dl></div>';
    }).join("");
  }

  /* ---------- Sheet (project / note modal) ---------- */
  var overlay = document.getElementById("sheetOverlay");
  var sheetContent = document.getElementById("sheetContent");
  var sheetState = null;
  var sheetLastFocus = null;

  function renderSheet() {
    if (!sheetState || !sheetContent) return;
    var ui = UI[lang];
    var html = "";
    if (sheetState.type === "project") {
      var p = PROJECTS[sheetState.id];
      if (!p) return;
      var c = p[lang];
      var clone = "git clone " + p.url + ".git";
      html = '<p class="eyebrow">' + esc(c.meta) + '</p><h3 id="sheetTitle">' + esc(p.name) + '</h3>' +
        '<p class="sub">' + esc(c.summary) + '</p>' +
        '<h4>' + esc(ui.highlights) + '</h4><ul class="evidence">' + c.points.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul>' +
        '<h4>' + esc(ui.stack) + '</h4><div class="tags" style="margin-top:0">' + c.stack.map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + '</div>' +
        '<h4>' + esc(ui.clone) + '</h4><div class="clone"><code>' + esc(clone) + '</code><button type="button" id="cloneCopy">' + esc(ui.copy) + '</button></div>' +
        '<div class="sheet-cta"><a class="btn" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(ui.openRepo) + '</a></div>';
      sheetContent.innerHTML = html;
      var btn = document.getElementById("cloneCopy");
      if (btn) {
        btn.addEventListener("click", function () {
          copyText(clone, function (ok) {
            btn.textContent = ok ? ui.copied : ui.copy;
            setTimeout(function () { btn.textContent = ui.copy; }, 1800);
          });
        });
      }
    } else {
      var n = NOTES.filter(function (x) { return x.id === sheetState.id; })[0];
      if (!n) return;
      var nc = n[lang];
      var repoProj = PROJECTS[n.repo];
      var repoUrl = (repoProj && repoProj.url) ? repoProj.url : ("https://github.com/demgkp1/" + n.repo);
      html = '<p class="eyebrow">' + esc(nc.tag) + ' · ' + esc(n.date) + ' · ' + esc(nc.read) + '</p><h3 id="sheetTitle">' + esc(nc.title) + '</h3>' +
        '<div class="body" style="margin-top:22px">' + nc.body.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + '</div>' +
        '<p class="callout">' + esc(nc.callout) + '</p>' +
        '<div class="sheet-cta"><a class="btn" href="' + esc(repoUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(ui.openRepo) + ' · ' + esc(n.repo) + '</a></div>';
      sheetContent.innerHTML = html;
    }
    var sheetCloseBtn = document.getElementById("sheetClose");
    if (sheetCloseBtn) sheetCloseBtn.setAttribute("aria-label", ui.close);
    var sheetBox = document.getElementById("sheetBox");
    if (sheetBox) sheetBox.scrollTop = 0;
  }

  function openSheet(state, triggerEl) {
    sheetState = state;
    sheetLastFocus = triggerEl || document.activeElement;
    renderSheet();
    overlay.hidden = false;
    overlay.classList.add("open");
    document.body.classList.add("lock");
    setBackgroundInert(true);
    document.getElementById("sheetClose").focus();
  }
  function closeSheet() {
    sheetState = null;
    overlay.hidden = true;
    overlay.classList.remove("open");
    if (!lbOpen) {
      document.body.classList.remove("lock");
      setBackgroundInert(false);
    }
    if (sheetLastFocus && typeof sheetLastFocus.focus === "function") {
      sheetLastFocus.focus();
    }
    sheetLastFocus = null;
  }

  var sheetClose = document.getElementById("sheetClose");
  if (sheetClose) sheetClose.addEventListener("click", closeSheet);
  if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSheet(); });

  /* ---------- Event delegation for sheets & print ---------- */
  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var projTrigger = target.closest("[data-open-project]");
    if (projTrigger) {
      openSheet({ type: "project", id: projTrigger.getAttribute("data-open-project") }, projTrigger);
      return;
    }
    var noteTrigger = target.closest("[data-open-note]");
    if (noteTrigger) {
      openSheet({ type: "note", id: noteTrigger.getAttribute("data-open-note") }, noteTrigger);
      return;
    }
    var printTrigger = target.closest("#printResumeBtn");
    if (printTrigger) {
      window.print();
    }
  });

  /* ---------- applyLang ---------- */
  function applyLang(next, opts) {
    var isInitial = Boolean(opts && opts.initial);
    var matchesInitialDom = isInitial && next === initialDomLang;
    lang = next;
    try { window.localStorage.setItem("dk-lang", lang); } catch (e) {}
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    if (UI[lang] && UI[lang].title) document.title = UI[lang].title;
    if (!matchesInitialDom) {
      i18nEls.forEach(function (el) {
        el.innerHTML = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-zh");
      });
      ariaEls.forEach(function (el) {
        el.setAttribute("aria-label", lang === "en" ? el.getAttribute("data-en-aria") : el.getAttribute("data-zh-aria"));
      });
    }
    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
      b.textContent = b.classList.contains("foot-lang") ? "EN / 中文" : (lang === "en" ? "中文" : "EN");
      b.setAttribute("aria-label", lang === "en" ? "切换到中文" : "Switch to English");
    });
    if (toggle && menu && UI[lang]) {
      toggle.setAttribute("aria-label", menu.classList.contains("open") ? UI[lang].closeMenu : UI[lang].openMenu);
    }
    updateThumbLabels();
    updatePhoneFrameLabels();
    renderGallery(true);
    var notesGrid = document.getElementById("notesGrid");
    if (!matchesInitialDom || !notesGrid || notesGrid.children.length === 0) {
      renderNotes();
    }
    var usesGrid = document.getElementById("usesGrid");
    if (!matchesInitialDom || !usesGrid || usesGrid.children.length === 0) {
      renderUses();
    }
    if (sheetState) renderSheet();
    if (lbOpen) renderLightbox();
    syncTimelineToggle();
  }

  document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = lang === "en" ? "zh" : "en";
      var isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
      if (!STANDALONE && isHttp) {
        var inEnDir = initialDomLang === "en" || /\/en(\/|\/index\.html)?$/.test(window.location.pathname);
        if (next === "en" && !inEnDir) {
          try { window.localStorage.setItem("dk-lang", next); } catch (e) {}
          window.location.href = "./en/" + window.location.hash;
          return;
        }
        if (next === "zh" && inEnDir) {
          try { window.localStorage.setItem("dk-lang", next); } catch (e) {}
          window.location.href = "../" + window.location.hash;
          return;
        }
      }
      applyLang(next);
    });
  });

  /* ---------- Mobile menu ---------- */
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("open")) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      setMenu(false);
    });
  }

  /* ---------- Global keys ---------- */
  var stageShell = document.querySelector(".stage-shell");
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lbOpen) closeLightbox();
      else if (sheetState) closeSheet();
      else if (menu && menu.classList.contains("open")) {
        setMenu(false);
        if (toggle) toggle.focus();
      }
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      var dir = e.key === "ArrowLeft" ? -1 : 1;
      if (lbOpen) {
        stepGallery(dir);
      } else if (!sheetState && stageShell && stageShell.contains(document.activeElement)) {
        e.preventDefault();
        stepGallery(dir);
      }
    }
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copyEmail");
  var copyNote = document.getElementById("copyNote");
  if (copyBtn && copyNote) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email");
      copyText(email, function (ok) {
        copyNote.textContent = ok ? UI[lang].mailCopied + email : UI[lang].copyFail;
      });
    });
  }

  /* ---------- Project filter ---------- */
  var fButtons = document.querySelectorAll(".filters button");
  var projects = document.querySelectorAll("#projectIndex .proj");
  var empty = document.getElementById("emptyState");
  fButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      fButtons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var f = btn.getAttribute("data-filter");
      var visible = 0;
      projects.forEach(function (p) {
        var cats = (p.getAttribute("data-cat") || "").split(" ");
        var show = f === "all" || cats.indexOf(f) !== -1;
        p.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.classList.toggle("show", visible === 0);
    });
  });

  /* ---------- Updates timeline collapse ---------- */
  var updatesTl = document.getElementById("updatesTimeline");
  var tlToggleWrap = document.getElementById("tlToggleWrap");
  var tlToggle = document.getElementById("tlToggle");
  var tlExtras = updatesTl ? updatesTl.querySelectorAll(".tl-extra") : [];
  var tlExpanded = false;
  function syncTimelineToggle() {
    if (!updatesTl || !tlToggleWrap || !tlToggle || !tlExtras.length) return;
    tlToggleWrap.hidden = false;
    updatesTl.classList.toggle("is-collapsed", !tlExpanded);
    tlToggle.setAttribute("aria-expanded", tlExpanded ? "true" : "false");
    tlToggle.textContent = tlExpanded
      ? (lang === "en" ? "Show fewer" : "收起")
      : (lang === "en"
          ? "Show all updates (" + updatesTl.children.length + ")"
          : "展开全部动态 (" + updatesTl.children.length + ")");
  }
  if (tlToggle) {
    tlToggle.addEventListener("click", function () {
      tlExpanded = !tlExpanded;
      syncTimelineToggle();
    });
  }

  /* ---------- Nav ScrollSpy ---------- */
  var spyTargets = [];
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    var id = (a.getAttribute("href") || "").slice(1);
    var el = id ? document.getElementById(id) : null;
    if (el) spyTargets.push({ id: id, el: el, link: a });
  });
  if ("IntersectionObserver" in window && spyTargets.length) {
    var activeSpyId = "";
    var spyVisible = {};
    var spyIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyVisible[entry.target.id] = true;
        } else {
          delete spyVisible[entry.target.id];
        }
      });
      var nextId = "";
      for (var i = 0; i < spyTargets.length; i++) {
        if (spyVisible[spyTargets[i].id]) {
          nextId = spyTargets[i].id;
          break;
        }
      }
      if (!nextId) return;
      if (nextId !== activeSpyId) {
        activeSpyId = nextId;
        spyTargets.forEach(function (t) {
          t.link.classList.toggle("active", t.id === activeSpyId);
        });
      }
    }, { rootMargin: "-22% 0px -62% 0px", threshold: 0 });
    spyTargets.forEach(function (t) { spyIo.observe(t.el); });
  }

  /* ---------- Init ---------- */
  initThumbs();
  applyLang(lang, { initial: true });

  /* ---------- Scroll reveal (run after applyLang so DOM layout is settled) ---------- */
  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pre");
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -20px 0px" });
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("pre");
        io.observe(el);
      } else {
        el.classList.add("in");
      }
    });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
