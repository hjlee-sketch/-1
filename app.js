/**
 * [위대한 고백] 고백엽서 인터랙션 스크립트
 * ------------------------------------------------------------------
 * config.js(화면 문구)와 letters-data.js(편지 데이터)를 읽어
 * 밤하늘 배경, 필터, 검색, 랜덤 뽑기, 펼친 편지 모달을 제어합니다.
 */
(function () {
  const config = window.SITE_CONFIG || {};
  const letters = Array.isArray(window.LETTERS_DATA) ? window.LETTERS_DATA : [];

  // 현재 필터/검색/모달 상태
  const state = {
    recipient: "전체",
    mind: "전체",
    query: "",
    showAll: false,
    curated: [],
    remaining: [],
    filtered: letters.slice(),
    renderedCards: [],
    activeModalIndex: -1,
    lastFocusedElement: null
  };

  // 필터 아이콘 SVG 모음
  const ICONS = {
    sparkles:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.6 3.7L17.5 8l-3.9 1.3L12 13l-1.6-3.7L6.5 8l3.9-1.3L12 3z"/><path d="M5 16l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9.9-2z"/><path d="M19 15l.7 1.5 1.5.7-1.5.7-.7 1.5-.7-1.5-1.5-.7 1.5-.7.7-1.5z"/></svg>',
    home:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M16 14.8c2.7.4 5 2.2 5 5.2"/></svg>',
    store:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/><path d="M10 20v-5h4v5"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3z"/></svg>',
    moon:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>',
    wand:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l5 5L8 21l-5-5L15 4z"/><path d="M12 7l5 5"/><path d="M5 3v3"/><path d="M3.5 4.5h3"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5s-7.5-4.8-9.5-9.2C.9 7.8 3.2 4 6.8 4c2.1 0 3.9 1.1 5.2 2.8C13.3 5.1 15.1 4 17.2 4c3.6 0 5.9 3.8 4.3 7.3-2 4.4-9.5 9.2-9.5 9.2z"/></svg>',
    sparkle4:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2z"/></svg>'
  };

  // DOM 참조
  const el = {
    starsLayer: document.getElementById("starsLayer"),
    meteorsLayer: document.getElementById("meteorsLayer"),
    heroBadgeText: document.getElementById("heroBadgeText"),
    heroEyebrow: document.getElementById("heroEyebrow"),
    heroTitle: document.getElementById("heroTitle"),
    heroDescription: document.getElementById("heroDescription"),
    participatedCountNumber: document.getElementById("participatedCountNumber"),
    participatedLabelText: document.getElementById("participatedLabelText"),
    sharedCountNumber: document.getElementById("sharedCountNumber"),
    sharedLabelText: document.getElementById("sharedLabelText"),
    heroStatsCaption: document.getElementById("heroStatsCaption"),
    randomBtnText: document.getElementById("randomBtnText"),
    randomLetterBtn: document.getElementById("randomLetterBtn"),
    recipientFilterLabel: document.getElementById("recipientFilterLabel"),
    mindFilterLabel: document.getElementById("mindFilterLabel"),
    recipientPills: document.getElementById("recipientPills"),
    mindPills: document.getElementById("mindPills"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    storiesBannerText: document.getElementById("storiesBannerText"),
    storiesHintText: document.getElementById("storiesHintText"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    lettersGrid: document.getElementById("lettersGrid"),
    showMoreWrap: document.getElementById("showMoreWrap"),
    showAllBtn: document.getElementById("showAllBtn"),
    showAllBtnText: document.getElementById("showAllBtnText"),
    showAllCountText: document.getElementById("showAllCountText"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    footerText: document.getElementById("footerText"),
    starfallOverlay: document.getElementById("starfallOverlay"),
    modal: document.getElementById("letterModal"),
    modalCard: document.querySelector("#letterModal .modal-card"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalTo: document.getElementById("modalTo"),
    modalMindBadge: document.getElementById("modalMindBadge"),
    modalBody: document.querySelector("#letterModal .modal-body"),
    modalStory: document.getElementById("modalStory"),
    modalPledgeBox: document.getElementById("modalPledgeBox"),
    modalPledgeTitle: document.getElementById("modalPledgeTitle"),
    modalPledge: document.getElementById("modalPledge"),
    modalDate: document.getElementById("modalDate"),
    modalSchool: document.getElementById("modalSchool"),
    modalPrevBtn: document.getElementById("modalPrevBtn"),
    modalNextBtn: document.getElementById("modalNextBtn"),
    modalAnotherRandomBtn: document.getElementById("modalAnotherRandomBtn")
  };

  function applyConfig() {
    if (config.pageTitle) document.title = config.pageTitle;
    const h = config.hero || {};
    if (h.badge) {
      el.heroBadgeText.textContent = h.badge;
    }
    if (h.eyebrow) {
      el.heroEyebrow.textContent = h.eyebrow;
    }
    if (h.titleLine1 || h.titleLine2) {
      el.heroTitle.textContent = "";
      el.heroTitle.appendChild(document.createTextNode(h.titleLine1 || ""));
      el.heroTitle.appendChild(document.createElement("br"));
      el.heroTitle.appendChild(document.createTextNode(h.titleLine2 || ""));
    }
    if (h.description) el.heroDescription.textContent = h.description;
    if (h.participatedCount != null && el.participatedCountNumber) {
      el.participatedCountNumber.textContent = String(h.participatedCount);
    }
    if (h.participatedLabel && el.participatedLabelText) {
      el.participatedLabelText.textContent = h.participatedLabel;
    }
    if (h.sharedCount != null && el.sharedCountNumber) {
      el.sharedCountNumber.textContent = String(h.sharedCount);
    }
    if (h.sharedLabel && el.sharedLabelText) {
      el.sharedLabelText.textContent = h.sharedLabel;
    }
    if (h.statsCaption && el.heroStatsCaption) {
      el.heroStatsCaption.textContent = h.statsCaption;
    }
    if (h.randomButtonText) el.randomBtnText.textContent = h.randomButtonText;

    const f = config.filters || {};
    if (f.recipientLabel) el.recipientFilterLabel.textContent = f.recipientLabel;
    if (f.mindLabel) el.mindFilterLabel.textContent = f.mindLabel;
    if (f.searchPlaceholder) el.searchInput.placeholder = f.searchPlaceholder;

    const l = config.labels || {};
    if (l.storiesBannerText && el.storiesBannerText) {
      el.storiesBannerText.textContent = l.storiesBannerText;
    }
    if (l.storiesHintText && el.storiesHintText) {
      el.storiesHintText.textContent = l.storiesHintText;
    }
    if (l.resetFilterText) {
      el.resetFiltersBtn.textContent = l.resetFilterText;
      el.emptyResetBtn.textContent = l.resetFilterText;
    }
    if (l.emptyTitle) el.emptyTitle.textContent = l.emptyTitle;
    if (l.emptyDescription) el.emptyDesc.textContent = l.emptyDescription;
    if (l.pledgeTitle) el.modalPledgeTitle.textContent = l.pledgeTitle;
    if (l.prevButton) el.modalPrevBtn.textContent = "← " + l.prevButton;
    if (l.nextButton) el.modalNextBtn.textContent = l.nextButton + " →";
    if (l.anotherRandomButton) el.modalAnotherRandomBtn.textContent = "✦ " + l.anotherRandomButton;

    if (config.footerText && el.footerText) {
      el.footerText.textContent = config.footerText;
    }
  }

  // 밤하늘 별 생성
  function renderStars() {
    if (!el.starsLayer) return;
    const fragment = document.createDocumentFragment();
    const starCount = 75;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("span");
      star.className = "sky-star";
      const size = (i % 5 === 0 ? 2.4 : i % 3 === 0 ? 1.8 : 1.2) + "px";
      star.style.width = size;
      star.style.height = size;
      star.style.left = ((i * 37) % 100) + "%";
      star.style.top = ((i * 53) % 100) + "%";
      star.style.setProperty("--twinkle-dur", (3 + (i % 5) * 0.9) + "s");
      star.style.setProperty("--twinkle-delay", "-" + ((i * 0.7) % 5).toFixed(1) + "s");
      star.style.setProperty("--star-min", i % 4 === 0 ? "0.25" : "0.12");
      star.style.setProperty("--star-max", i % 3 === 0 ? "0.9" : "0.6");
      fragment.appendChild(star);
    }
    el.starsLayer.appendChild(fragment);
  }

  // 뒷배경에 간헐적으로 떨어지는 별똥별 생성
  function renderAmbientMeteors() {
    if (!el.meteorsLayer) return;
    const presets = [
      { top: "10%", left: "22%", len: "125px", angle: "-32deg", dur: "8.5s", delay: "-1.2s", op: "0.65" },
      { top: "18%", left: "72%", len: "145px", angle: "-36deg", dur: "11s", delay: "-4.8s", op: "0.75" },
      { top: "32%", left: "44%", len: "105px", angle: "-28deg", dur: "9.5s", delay: "-7.1s", op: "0.55" },
      { top: "48%", left: "84%", len: "135px", angle: "-34deg", dur: "12.5s", delay: "-2.9s", op: "0.68" },
      { top: "64%", left: "28%", len: "115px", angle: "-30deg", dur: "10.5s", delay: "-8.6s", op: "0.52" },
      { top: "24%", left: "56%", len: "110px", angle: "-35deg", dur: "14s", delay: "-10.4s", op: "0.6" }
    ];
    const fragment = document.createDocumentFragment();
    presets.forEach((p) => {
      const m = document.createElement("span");
      m.className = "ambient-meteor";
      m.style.top = p.top;
      m.style.left = p.left;
      m.style.setProperty("--meteor-len", p.len);
      m.style.setProperty("--meteor-angle", p.angle);
      m.style.setProperty("--meteor-dur", p.dur);
      m.style.setProperty("--meteor-delay", p.delay);
      m.style.setProperty("--meteor-opacity", p.op);
      fragment.appendChild(m);
    });
    el.meteorsLayer.appendChild(fragment);
  }

  function getMindVisual(mindCategory) {
    switch (mindCategory) {
      case "고마워요":
        return { className: "mind-badge--thank", symbol: "★" };
      case "미안해요":
        return { className: "mind-badge--sorry", symbol: "☾" };
      case "응원해요":
        return { className: "mind-badge--cheer", symbol: "✦" };
      case "소중해요":
        return { className: "mind-badge--precious", symbol: "♥" };
      default:
        return { className: "mind-badge--other", symbol: "✦" };
    }
  }

  function matchesQuery(letter, q) {
    if (!q) return true;
    const target = [
      letter.to,
      letter.toCategory,
      letter.mind,
      letter.story,
      letter.pledge,
      letter.school
    ]
      .join(" ")
      .toLowerCase();
    return target.includes(q);
  }

  function buildCuratedGroups() {
    const f = config.featured || {};
    if (!f.enabled) {
      state.curated = letters.slice();
      state.remaining = [];
      return;
    }

    const categories = f.categories || ["고마워요", "미안해요", "응원해요", "소중해요"];
    const perCat = Number(f.perCategory) || 8;
    const idsMap = f.featuredIdsByCategory || {};
    const byId = new Map(letters.map((item) => [item.id, item]));
    const pickedIds = new Set();
    const buckets = {};

    categories.forEach((cat) => {
      const list = [];
      const preferredIds = Array.isArray(idsMap[cat]) ? idsMap[cat] : [];

      preferredIds.forEach((id) => {
        if (list.length >= perCat) return;
        const item = byId.get(id);
        if (item && !pickedIds.has(item.id)) {
          list.push(item);
          pickedIds.add(item.id);
        }
      });

      if (list.length < perCat) {
        const candidates = letters
          .filter((item) => item.mindCategory === cat && !pickedIds.has(item.id))
          .sort((a, b) => (b.story || "").length - (a.story || "").length);
        for (let i = 0; i < candidates.length && list.length < perCat; i++) {
          list.push(candidates[i]);
          pickedIds.add(candidates[i].id);
        }
      }

      buckets[cat] = list;
    });

    // 4개 주제가 한 줄마다 고루 섞이도록 라운드 로빈 배치
    const interleaved = [];
    for (let i = 0; i < perCat; i++) {
      categories.forEach((cat) => {
        if (buckets[cat] && buckets[cat][i]) {
          interleaved.push(buckets[cat][i]);
        }
      });
    }

    state.curated = interleaved;

    // 나머지 사연도 대상자 분류가 고루 섞이도록 라운드 로빈 배치
    const rawRemaining = letters.filter((item) => !pickedIds.has(item.id));
    const remOrder = ["가족", "학교 밖 친구", "동네 이웃·상인", "공공·안전 지킴이", "기타"];
    const remBuckets = new Map(remOrder.map((k) => [k, []]));
    rawRemaining.forEach((item) => {
      const key = remBuckets.has(item.toCategory) ? item.toCategory : "기타";
      remBuckets.get(key).push(item);
    });
    const remInterleaved = [];
    let added = true;
    while (added) {
      added = false;
      remOrder.forEach((k) => {
        const list = remBuckets.get(k);
        if (list && list.length > 0) {
          remInterleaved.push(list.shift());
          added = true;
        }
      });
    }
    state.remaining = remInterleaved;
  }

  function isFilterActive() {
    return state.recipient !== "전체" || state.mind !== "전체" || state.query.trim() !== "";
  }

  function computeFiltered() {
    const q = state.query.trim().toLowerCase();
    if (!isFilterActive()) {
      const f = config.featured || {};
      if (f.enabled && !state.showAll) {
        state.filtered = state.curated.slice();
      } else {
        state.filtered = state.curated.concat(state.remaining);
      }
      return;
    }

    state.filtered = letters.filter((item) => {
      const matchRecipient = state.recipient === "전체" || item.toCategory === state.recipient;
      const matchMind = state.mind === "전체" || item.mindCategory === state.mind;
      return matchRecipient && matchMind && matchesQuery(item, q);
    });
  }

  // 필터 버튼 렌더링 (검색어와 반대축 필터를 반영해 정확한 건수 표시)
  function renderFilterPills() {
    const q = state.query.trim().toLowerCase();
    const recipients = (config.filters && config.filters.recipients) || [];
    const minds = (config.filters && config.filters.minds) || [];

    // 받는 사람 필 렌더링
    el.recipientPills.textContent = "";
    recipients.forEach((opt) => {
      const count = letters.filter((item) => {
        const okMind = state.mind === "전체" || item.mindCategory === state.mind;
        const okKey = opt.key === "전체" || item.toCategory === opt.key;
        return okMind && okKey && matchesQuery(item, q);
      }).length;

      const btn = createFilterPill(opt, count, state.recipient === opt.key, () => {
        state.recipient = opt.key;
        updateView();
      });
      el.recipientPills.appendChild(btn);
    });

    // 마음 필 렌더링
    el.mindPills.textContent = "";
    minds.forEach((opt) => {
      const count = letters.filter((item) => {
        const okRecipient = state.recipient === "전체" || item.toCategory === state.recipient;
        const okKey = opt.key === "전체" || item.mindCategory === opt.key;
        return okRecipient && okKey && matchesQuery(item, q);
      }).length;

      const btn = createFilterPill(opt, count, state.mind === opt.key, () => {
        state.mind = opt.key;
        updateView();
      });
      el.mindPills.appendChild(btn);
    });
  }

  function createFilterPill(opt, count, isActive, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-pill" + (isActive ? " is-active" : "");
    btn.dataset.key = opt.key;
    btn.setAttribute("aria-pressed", String(isActive));

    if (opt.icon && ICONS[opt.icon]) {
      const iconSpan = document.createElement("span");
      iconSpan.className = "pill-icon";
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.innerHTML = ICONS[opt.icon];
      btn.appendChild(iconSpan);
    }

    const labelSpan = document.createElement("span");
    labelSpan.textContent = opt.label;
    btn.appendChild(labelSpan);

    const countSpan = document.createElement("span");
    countSpan.className = "pill-count";
    countSpan.textContent = String(count);
    btn.appendChild(countSpan);

    btn.addEventListener("click", onClick);
    return btn;
  }

  // 편지 카드 그리드 렌더링
  function renderCards() {
    const l = config.labels || {};
    const f = config.featured || {};
    const toPrefix = l.toPrefix || "To.";
    const filteredActive = isFilterActive();
    const showReset = filteredActive || (f.enabled && state.showAll);

    if (el.resetFiltersBtn) {
      el.resetFiltersBtn.hidden = !showReset;
    }
    el.clearSearchBtn.hidden = state.query.length === 0;

    // 전체 사연 보기 / 접기 버튼 표시 제어
    if (!filteredActive && f.enabled && state.remaining.length > 0) {
      el.showMoreWrap.hidden = false;
      if (state.showAll) {
        el.showAllBtnText.textContent = f.collapseButtonText || "대표 사연 32통만 보기";
        el.showAllCountText.textContent = "";
      } else {
        el.showAllBtnText.textContent = f.showAllButtonText || "전체 사연 보기";
        el.showAllCountText.textContent = `(나머지 ${state.remaining.length}통 더 보기 · 총 ${letters.length}통)`;
      }
    } else {
      el.showMoreWrap.hidden = true;
    }

    el.lettersGrid.textContent = "";

    if (state.filtered.length === 0) {
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    const cardEntries = [];

    state.filtered.forEach((letter, idx) => {
      const card = document.createElement("article");
      card.className = "letter-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${toPrefix} ${letter.to} - ${letter.mind} 편지 열기`);

      const top = document.createElement("div");
      top.className = "card-top";

      const topicRow = document.createElement("div");
      topicRow.className = "card-topic-row";

      const visual = getMindVisual(letter.mindCategory);
      const badge = document.createElement("span");
      badge.className = `mind-badge ${visual.className}`;
      badge.textContent = `${visual.symbol} ${letter.mind}`;
      topicRow.appendChild(badge);

      const toEl = document.createElement("span");
      toEl.className = "card-to";
      toEl.textContent = `${toPrefix} ${letter.to}`;

      top.appendChild(topicRow);
      top.appendChild(toEl);

      const body = document.createElement("div");
      body.className = "card-body";

      const storyEl = document.createElement("p");
      storyEl.className = "card-story";
      storyEl.textContent = letter.story;

      const moreBtn = document.createElement("button");
      moreBtn.type = "button";
      moreBtn.className = "card-more-btn";
      moreBtn.textContent = "이어서 읽기 →";

      moreBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setActiveCard(card);
        openModalAt(idx);
      });

      body.appendChild(storyEl);
      body.appendChild(moreBtn);

      const footer = document.createElement("div");
      footer.className = "card-footer";

      const dateEl = document.createElement("span");
      dateEl.className = "card-date";
      dateEl.textContent = letter.date;

      footer.appendChild(dateEl);

      card.appendChild(top);
      card.appendChild(body);
      card.appendChild(footer);

      card.addEventListener("click", () => {
        setActiveCard(card);
        openModalAt(idx);
      });
      card.addEventListener("keydown", (e) => {
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveCard(card);
          openModalAt(idx);
        }
      });

      cardEntries.push({ card, storyEl });
      fragment.appendChild(card);
    });

    el.lettersGrid.appendChild(fragment);
    state.renderedCards = cardEntries;
    checkCardOverflows(cardEntries);
  }

  function setActiveCard(activeCard) {
    el.lettersGrid.querySelectorAll(".letter-card.is-active").forEach((c) => {
      c.classList.remove("is-active");
    });
    if (activeCard) {
      activeCard.classList.add("is-active");
    }
  }

  function checkCardOverflows(entries) {
    entries.forEach(({ card, storyEl }) => {
      card.classList.add("has-overflow");
      const maxPx = parseFloat(getComputedStyle(storyEl).maxHeight);
      if (!Number.isFinite(maxPx) || storyEl.scrollHeight <= maxPx + 4) {
        card.classList.remove("has-overflow");
      }
    });
  }

  function updateView() {
    computeFiltered();
    renderFilterPills();
    renderCards();
  }

  function resetAllFilters() {
    state.recipient = "전체";
    state.mind = "전체";
    state.query = "";
    state.showAll = false;
    el.searchInput.value = "";
    updateView();
  }

  // 모달 열기/닫기/탐색
  function openModalAt(index, fromStar = false) {
    if (state.filtered.length === 0) return;
    const safeIdx = ((index % state.filtered.length) + state.filtered.length) % state.filtered.length;
    state.activeModalIndex = safeIdx;
    const letter = state.filtered[safeIdx];
    const l = config.labels || {};

    if (el.modal.hidden && !state.lastFocusedElement) {
      state.lastFocusedElement = document.activeElement;
    }

    el.modalTo.textContent = `${l.toPrefix || "TO."} ${letter.to}`;

    const visual = getMindVisual(letter.mindCategory);
    el.modalMindBadge.className = `modal-mind-badge ${visual.className}`;
    el.modalMindBadge.textContent = `${visual.symbol} ${letter.mind}`;

    el.modalStory.textContent = letter.story;

    if (letter.pledge && letter.pledge.trim()) {
      el.modalPledgeBox.hidden = false;
      el.modalPledge.textContent = letter.pledge;
    } else {
      el.modalPledgeBox.hidden = true;
    }

    el.modalDate.textContent = letter.date;
    el.modalSchool.textContent = letter.school || "";

    const hasMultiple = state.filtered.length > 1;
    el.modalPrevBtn.disabled = !hasMultiple;
    el.modalNextBtn.disabled = !hasMultiple;
    el.modalAnotherRandomBtn.disabled = !hasMultiple;

    if (el.modalCard) {
      el.modalCard.classList.remove("from-star");
      if (fromStar) {
        void el.modalCard.offsetWidth;
        el.modalCard.classList.add("from-star");
      }
    }

    el.modal.hidden = false;
    if (el.modalBody) el.modalBody.scrollTop = 0;
    document.body.style.overflow = "hidden";
    el.modalCloseBtn.focus();
  }

  function closeModal() {
    if (el.modal.hidden) return;
    el.modal.hidden = true;
    document.body.style.overflow = "";
    state.activeModalIndex = -1;
    setActiveCard(null);
    if (el.modalCard) el.modalCard.classList.remove("from-star");
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
    state.lastFocusedElement = null;
  }

  let starfallTimer = null;
  let starfallCleanupTimer = null;
  let lastStarOriginIdx = -1;

  // 누를 때마다 서로 다른 방향에서 날아오는 별똥별 시작 좌표 (vw, vh)
  const STARFALL_ORIGINS = [
    { vw: 38, vh: -42 },
    { vw: -38, vh: -40 },
    { vw: -34, vh: 38 },
    { vw: 34, vh: 38 },
    { vw: 45, vh: -16 },
    { vw: -45, vh: -16 }
  ];

  function pickStarOrigin() {
    let idx = Math.floor(Math.random() * STARFALL_ORIGINS.length);
    if (STARFALL_ORIGINS.length > 1 && idx === lastStarOriginIdx) {
      idx = (idx + 1) % STARFALL_ORIGINS.length;
    }
    lastStarOriginIdx = idx;
    const origin = STARFALL_ORIGINS[idx];
    const sxPx = (origin.vw / 100) * window.innerWidth;
    const syPx = (origin.vh / 100) * window.innerHeight;
    const tailDeg = (Math.atan2(syPx, sxPx) * 180) / Math.PI;
    return {
      startX: `${origin.vw}vw`,
      startY: `${origin.vh}vh`,
      tailAngle: `${tailDeg.toFixed(1)}deg`
    };
  }

  function openRandomLetter() {
    if (state.filtered.length === 0) {
      resetAllFilters();
    }
    if (state.filtered.length === 0) return;

    let randIdx = Math.floor(Math.random() * state.filtered.length);
    if (state.filtered.length > 1 && randIdx === state.activeModalIndex) {
      randIdx = (randIdx + 1) % state.filtered.length;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el.starfallOverlay || prefersReduced) {
      openModalAt(randIdx, true);
      return;
    }

    if (el.modal.hidden) {
      state.lastFocusedElement = document.activeElement;
    } else {
      el.modal.hidden = true;
    }

    clearTimeout(starfallTimer);
    clearTimeout(starfallCleanupTimer);

    const dir = pickStarOrigin();
    el.starfallOverlay.style.setProperty("--start-x", dir.startX);
    el.starfallOverlay.style.setProperty("--start-y", dir.startY);
    el.starfallOverlay.style.setProperty("--tail-angle", dir.tailAngle);

    // 별똥별 애니메이션 재실행 (도착 후 중앙에서 충분히 빛난 뒤 편지 열림)
    el.starfallOverlay.hidden = true;
    void el.starfallOverlay.offsetWidth;
    el.starfallOverlay.hidden = false;
    document.body.style.overflow = "hidden";

    starfallTimer = setTimeout(() => {
      openModalAt(randIdx, true);
    }, 1260);

    starfallCleanupTimer = setTimeout(() => {
      el.starfallOverlay.hidden = true;
    }, 1660);
  }

  function bindEvents() {
    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      updateView();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      updateView();
      el.searchInput.focus();
    });

    el.resetFiltersBtn.addEventListener("click", resetAllFilters);
    el.emptyResetBtn.addEventListener("click", resetAllFilters);
    el.randomLetterBtn.addEventListener("click", openRandomLetter);

    if (el.showAllBtn) {
      el.showAllBtn.addEventListener("click", () => {
        const wasExpanded = state.showAll;
        state.showAll = !wasExpanded;
        updateView();
        if (wasExpanded) {
          el.lettersGrid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    el.modalCloseBtn.addEventListener("click", closeModal);
    el.modal.addEventListener("click", (e) => {
      if (e.target === el.modal) closeModal();
    });

    el.modalPrevBtn.addEventListener("click", () => {
      openModalAt(state.activeModalIndex - 1);
    });
    el.modalNextBtn.addEventListener("click", () => {
      openModalAt(state.activeModalIndex + 1);
    });
    el.modalAnotherRandomBtn.addEventListener("click", openRandomLetter);

    document.addEventListener("keydown", (e) => {
      if (el.modal.hidden) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowLeft") {
        openModalAt(state.activeModalIndex - 1);
      } else if (e.key === "ArrowRight") {
        openModalAt(state.activeModalIndex + 1);
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.renderedCards) checkCardOverflows(state.renderedCards);
      }, 150);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (state.renderedCards) checkCardOverflows(state.renderedCards);
      });
    }
  }

  // 초기화
  applyConfig();
  buildCuratedGroups();
  renderStars();
  renderAmbientMeteors();
  bindEvents();
  updateView();
})();
