/**
 * HTML template renderer for demgkp1.github.io
 * Aligned 1:1 with src/data/site.mjs (SITE) and src/styles.css.
 * Supports two output modes:
 *  - "pages": GitHub Pages static site (external ./styles.css, ./app.js, assets/*)
 *  - "standalone": Single-file portable HTML (inlined CSS/JS & deduplicated Base64)
 */

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeJson(obj) {
  return JSON.stringify(obj).replace(/<\//g, "<\\/");
}

function normalizeBlankRel(html) {
  return String(html ?? "").replace(
    /<a\b([^>]*\btarget=["']_blank["'][^>]*)>/gi,
    (full, attrs) => {
      if (/\brel=["'][^"']*["']/i.test(attrs)) {
        return `<a${attrs.replace(/\brel=["'][^"']*["']/i, 'rel="noopener noreferrer"')}>`;
      }
      return `<a${attrs} rel="noopener noreferrer">`;
    }
  );
}

function buildProjectsMap(projectsList) {
  const map = {};
  for (const p of projectsList || []) {
    if (!p?.id) continue;
    map[p.id] = {
      name: p.name,
      url: p.url,
      zh: p.sheet.zh,
      en: p.sheet.en,
    };
  }
  return map;
}

function createBiHelpers(isEn) {
  const biAttr = (zh, en) =>
    isEn ? `data-zh="${esc(zh)}" data-en="${esc(en)}"` : `data-en="${esc(en)}"`;
  const biVal = (zh, en) => (isEn ? en : zh);
  const biText = (zh, en) => esc(isEn ? en : zh);
  const biHtml = (zh, en) => (isEn ? en : zh);
  const biAria = (zh, en) =>
    isEn
      ? `aria-label="${esc(en)}" data-zh-aria="${esc(zh)}" data-en-aria="${esc(en)}"`
      : `aria-label="${esc(zh)}" data-en-aria="${esc(en)}"`;
  return { biAttr, biVal, biText, biHtml, biAria };
}

function renderNotesHtml(notes, ui, isEn) {
  const langKey = isEn ? "en" : "zh";
  return (notes || [])
    .map((n) => {
      const c = n[langKey];
      return `<article class="note"><span class="tag">${esc(c.tag)}</span><h3>${esc(c.title)}</h3><p>${esc(c.excerpt)}</p><div class="meta"><span>${esc(n.date)} · ${esc(c.read)}</span><button type="button" class="more" data-open-note="${esc(n.id)}">${esc(ui.readNote)}<span class="chev"></span></button></div></article>`;
    })
    .join("");
}

function renderUsesHtml(uses, isEn) {
  const langKey = isEn ? "en" : "zh";
  return ((uses && uses[langKey]) || [])
    .map(
      (g) =>
        `<div class="use"><h3>${esc(g.title)}</h3><dl>${(g.rows || [])
          .map((r) => `<div class="row"><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`)
          .join("")}</dl></div>`
    )
    .join("");
}

function renderFeaturedCard(p, isEn) {
  const { biAttr, biText, biHtml, biAria } = createBiHelpers(isEn);
  const verStr = p.version ? `${p.version} · ${p.date}` : p.date;
  const specsHtml = (p.featuredSpecs || [])
    .map((s) => `          <li ${biAttr(s.zh, s.en)}>${biText(s.zh, s.en)}</li>`)
    .join("\n");

  const tagsHtml = (p.featuredTags || []).length
    ? `\n        <div class="tags">${p.featuredTags
        .map((t) =>
          t.en === t.zh
            ? `<span>${esc(t.zh)}</span>`
            : `<span ${biAttr(t.zh, t.en)}>${biText(t.zh, t.en)}</span>`
        )
        .join("")}</div>`
    : "";

  const valueHtml = p.valueZh
    ? `\n        <p class="value" ${biAttr(p.valueZh, p.valueEn)}>${biHtml(p.valueZh, p.valueEn)}</p>`
    : "";

  const isWide = p.featuredTheme === "wide";
  const innerHtml = `        <div class="kicker"><span class="rank" ${biAttr(p.badgeZh, p.badgeEn)}>${biText(p.badgeZh, p.badgeEn)}</span><span class="ver">${esc(verStr)}</span><span class="ver" ${biAttr(p.categoryBadgeZh, p.categoryBadgeEn)}>${biText(p.categoryBadgeZh, p.categoryBadgeEn)}</span></div>
        <h3 ${biAttr(p.featuredTitleZh, p.featuredTitleEn)}>${biText(p.featuredTitleZh, p.featuredTitleEn)}</h3>
        <p class="lead" ${biAttr(p.featuredDescZh, p.featuredDescEn)}>${biText(p.featuredDescZh, p.featuredDescEn)}</p>${valueHtml}
        <ul class="evidence">
${specsHtml}
        </ul>${tagsHtml}${isWide ? "" : '\n        <div class="spacer"></div>'}
        <div class="card-cta">
          <button type="button" class="btn" data-open-project="${esc(p.id)}" ${biAttr(p.featuredCtaZh, p.featuredCtaEn)}>${biText(p.featuredCtaZh, p.featuredCtaEn)}</button>
          <a class="more" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span ${biAttr("查看仓库", "Repository")}>${biText("查看仓库", "Repository")}</span><span class="chev"></span></a>
        </div>`;

  if (isWide) {
    const layersHtml = (p.platformMatrix || [])
      .map((l) => {
        const hasLvBi = Boolean(l.lvEn && l.lvEn !== l.lv);
        const lvAttr = hasLvBi ? ` ${biAttr(l.lv, l.lvEn)}` : "";
        const lvText = hasLvBi ? biText(l.lv, l.lvEn) : esc(l.lv);
        const hasNameBi = l.nameEn !== l.nameZh;
        const nameAttr = hasNameBi ? ` ${biAttr(l.nameZh, l.nameEn)}` : "";
        const nameText = hasNameBi ? biText(l.nameZh, l.nameEn) : esc(l.nameZh);
        const hasDescBi = l.descEn !== l.descZh;
        const descAttr = hasDescBi ? ` ${biAttr(l.descZh, l.descEn)}` : "";
        const descText = hasDescBi ? biText(l.descZh, l.descEn) : esc(l.descZh);
        return `        <div class="layer${l.hot ? " hot" : ""}"><span class="lv"${lvAttr}>${lvText}</span><b${nameAttr}>${nameText}</b><span${descAttr}>${descText}</span></div>`;
      })
      .join("\n");

    return `    <article class="flag">
      <div>
${innerHtml}
      </div>
      <div class="layers" ${biAria("适配层级示意", "Adapter tiers")}>
${layersHtml}
      </div>
    </article>`;
  }

  return `      <article class="card">
${innerHtml}
      </article>`;
}

export function renderHtml({ site, css, js, mode, assets, defaultLang = "zh", basePath = "" }) {
  const isStandalone = mode === "standalone";
  const isEn = defaultLang === "en";
  const prefix = isStandalone ? "" : basePath;
  const { biAttr, biVal, biText, biHtml, biAria } = createBiHelpers(isEn);
  const meta = site.meta;
  const siteUrl = meta.siteUrl.replace(/\/$/, "");
  const zhUrl = `${siteUrl}/`;
  const enUrl = `${siteUrl}/en/`;
  const canonicalUrl = isEn ? enUrl : zhUrl;
  const pageTitle = isEn ? meta.titleEn : meta.titleZh;
  const pageDesc = isEn ? meta.descEn : meta.descZh;
  const ogCoverUrl = assets.ogCoverUrl || `${siteUrl}/assets/og-cover.jpg`;
  const avatarUrl = `${siteUrl}/assets/avatar.jpg`;

  const avatarImg = (alt, lazy = false, extraAttrs = "") => {
    const hasDims = /\bwidth=/.test(extraAttrs) && /\bheight=/.test(extraAttrs);
    const dimsAttr = hasDims ? "" : ' width="403" height="403"';
    if (isStandalone) {
      return `<img data-avatar alt="${esc(alt)}"${dimsAttr}${extraAttrs ? " " + extraAttrs : ""}>`;
    }
    return `<img src="${esc(prefix)}assets/avatar.jpg" data-avatar alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ""}${dimsAttr}${extraAttrs ? " " + extraAttrs : ""}>`;
  };

  const firstGallery = site.gallery[0];
  const stageImgAttr = isStandalone ? 'loading="lazy" decoding="async"' : `src="${esc(prefix + firstGallery.asset)}" loading="lazy" decoding="async"`;
  const lbImgAttr = isStandalone ? 'decoding="async"' : `src="${esc(prefix + firstGallery.asset)}" decoding="async"`;

  const projectsList = site.projects;
  const projectsMap = buildProjectsMap(projectsList);
  const featuredList = projectsList.filter((p) => p.featured);
  const footerFeatured = projectsList.filter((p) => p.footerGroup === "featured");
  const footerMore = projectsList.filter((p) => p.footerGroup === "more");

  const hero = site.hero;
  const orch = hero.orch;
  const about = site.about;
  const contact = site.contact;
  const uiZh = site.ui.zh;
  const uiEn = site.ui.en;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: meta.author,
    alternateName: meta.handle,
    url: canonicalUrl,
    image: avatarUrl,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Sun Yat-sen University, Shenzhen Campus",
    },
    sameAs: [meta.githubUrl],
    knowsAbout: [
      "AI Agent Orchestration",
      "Linux Desktop Systems",
      "Wayland",
      "HarmonyOS NEXT",
      "Embodied AI",
      "Computer Vision",
    ],
  };

  const headIconHtml = isStandalone
    ? `<link rel="icon" type="image/jpeg" href="${esc(assets.avatar)}">`
    : `<link rel="icon" type="image/jpeg" href="${esc(prefix)}assets/avatar.jpg">\n<link rel="apple-touch-icon" href="${esc(prefix)}assets/avatar.jpg">`;

  const headMetaSeo = isStandalone
    ? `\n<meta name="robots" content="noindex, nofollow">`
    : `\n<link rel="canonical" href="${esc(canonicalUrl)}">\n<link rel="alternate" hreflang="zh-CN" href="${esc(zhUrl)}">\n<link rel="alternate" hreflang="en" href="${esc(enUrl)}">\n<link rel="alternate" hreflang="x-default" href="${esc(zhUrl)}">\n<meta property="og:url" content="${esc(canonicalUrl)}">\n<meta property="og:locale" content="${isEn ? "en_US" : "zh_CN"}">\n<meta property="og:locale:alternate" content="${isEn ? "zh_CN" : "en_US"}">`;

  const headJsonLd = isStandalone
    ? ""
    : `\n<script type="application/ld+json">${safeJson(jsonLd)}</script>`;

  const styleBlock = isStandalone
    ? `<style>\n${css}\n</style>`
    : `<link rel="stylesheet" href="${esc(prefix || "./")}styles.css">`;

  const pickRuntimeUi = (u = {}) => ({
    readNote: u.readNote,
    highlights: u.highlights,
    stack: u.stack,
    clone: u.clone,
    copy: u.copy,
    copied: u.copied,
    openRepo: u.openRepo,
    close: u.close,
    copyFail: u.copyFail,
    mailCopied: u.mailCopied,
    openMenu: u.openMenu,
    closeMenu: u.closeMenu,
    title: u.title,
  });

  const runtime = {
    GALLERY: site.gallery.map((g) => ({
      src: isStandalone ? assets.byName[g.asset] : `${prefix}${g.asset}`,
      fit: g.fit || "",
      zh: g.zh,
      en: g.en,
    })),
    NOTES: site.notes,
    USES: site.uses,
    PROJECTS: projectsMap,
    UI: {
      zh: pickRuntimeUi(site.ui?.zh),
      en: pickRuntimeUi(site.ui?.en),
    },
    STANDALONE: isStandalone,
  };

  const scriptBlock = isStandalone
    ? `<script>window.__SITE_RUNTIME__=${safeJson(runtime)};</script>\n<script>\n${js}\n</script>`
    : `<script>window.__SITE_RUNTIME__=${safeJson(runtime)};</script>\n<script src="${esc(prefix || "./")}app.js"></script>`;

  const featuredHtmlParts = [];
  if (featuredList[0]) {
    featuredHtmlParts.push(renderFeaturedCard(featuredList[0], isEn));
  }
  for (let i = 1; i < featuredList.length; i += 2) {
    const pair = featuredList.slice(i, i + 2);
    featuredHtmlParts.push(
      `    <div class="duo">\n${pair.map((p) => renderFeaturedCard(p, isEn)).join("\n")}\n    </div>`
    );
  }

  const updatesHtml = site.updates
    .map((u, idx) => {
      const hasTagBi = u.tagEn !== u.tagZh;
      const tagAttr = hasTagBi ? ` ${biAttr(u.tagZh, u.tagEn)}` : "";
      const tagText = hasTagBi ? biText(u.tagZh, u.tagEn) : esc(u.tagZh);
      const hasTitleBi = u.titleEn !== u.titleZh;
      const titleAttr = hasTitleBi ? ` ${biAttr(u.titleZh, u.titleEn)}` : "";
      const titleText = hasTitleBi ? biText(u.titleZh, u.titleEn) : esc(u.titleZh);
      const itemClasses = [];
      if (u.hot) itemClasses.push("hot");
      if (idx >= 5) itemClasses.push("tl-extra");
      const classAttr = itemClasses.length ? ` class="${itemClasses.join(" ")}"` : "";
      const linksHtml =
        u.links.length > 1
          ? `        <span>\n${u.links
              .map(
                (l) =>
                  `          <a class="go" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${
                    l.labelEn !== l.labelZh
                      ? `<span ${biAttr(l.labelZh, l.labelEn)}>${biText(l.labelZh, l.labelEn)}</span>`
                      : esc(l.labelZh)
                  }<span class="chev"></span></a>`
              )
              .join("\n")}\n        </span>`
          : `        <a class="go" href="${esc(u.links[0].url)}" target="_blank" rel="noopener noreferrer"><span ${biAttr(u.links[0].labelZh, u.links[0].labelEn)}>${biText(u.links[0].labelZh, u.links[0].labelEn)}</span><span class="chev"></span></a>`;

      return `      <li${classAttr}>
        <time datetime="${esc(u.date)}">${esc(u.date)}</time>
        <div>
          <h3><span${titleAttr}>${titleText}</span> <span class="status${u.hot ? "" : " gray"}"${tagAttr}>${tagText}</span></h3>
          <p ${biAttr(u.descZh, u.descEn)}>${biText(u.descZh, u.descEn)}</p>
        </div>
${linksHtml}
      </li>`;
    })
    .join("\n");

  const creedHtml = site.creed
    .map((c) => {
      const proofZhHtml = normalizeBlankRel(c.proofZh);
      const proofEnHtml = normalizeBlankRel(c.proofEn);
      return `      <div class="principle rv">
        <span class="num" ${biAttr(c.labelZh, c.labelEn)}>${biText(c.labelZh, c.labelEn)}</span>
        <h3 ${biAttr(c.titleZh, c.titleEn)}>${biText(c.titleZh, c.titleEn)}</h3>
        <p ${biAttr(c.descZh, c.descEn)}>${biText(c.descZh, c.descEn)}</p>
        <p class="proof" ${biAttr(proofZhHtml, proofEnHtml)}>${biHtml(proofZhHtml, proofEnHtml)}</p>
      </div>`;
    })
    .join("\n");

  const notesHtml = renderNotesHtml(site.notes, isEn ? uiEn : uiZh, isEn);
  const usesHtml = renderUsesHtml(site.uses, isEn);

  const projectIndexHtml = projectsList
    .map((p, idx) => {
      const statusZh = p.version ? `${p.version} · ${p.date}` : p.badgeZh;
      const statusEn = p.version ? `${p.version} · ${p.date}` : p.badgeEn;
      const hasStatusBi = statusEn !== statusZh;
      const statusAttr = hasStatusBi ? ` ${biAttr(statusZh, statusEn)}` : "";
      const statusText = hasStatusBi ? biText(statusZh, statusEn) : esc(statusZh);
      const isGray = idx >= 4 && p.id !== "smolvla-hansrobot";
      return `      <article class="proj" data-cat="${esc(p.cats)}">
        <span class="no">${esc(p.num)}</span>
        <div>
          <h3>${esc(p.name)} <span class="status${isGray ? " gray" : ""}"${statusAttr}>${statusText}</span></h3>
          <p ${biAttr(p.indexDescZh, p.indexDescEn)}>${biText(p.indexDescZh, p.indexDescEn)}</p>
          <div class="meta">${(p.indexTags || [])
            .map((t) =>
              t.en === t.zh
                ? `<span>${esc(t.zh)}</span>`
                : `<span ${biAttr(t.zh, t.en)}>${biText(t.zh, t.en)}</span>`
            )
            .join("")}</div>
        </div>
        <div class="actions">
          <button type="button" class="more" data-open-project="${esc(p.id)}"><span ${biAttr("详情", "Details")}>${biText("详情", "Details")}</span><span class="chev"></span></button>
          <a class="go" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"><span ${biAttr("仓库", "Repo")}>${biText("仓库", "Repo")}</span><span class="chev"></span></a>
        </div>
      </article>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="${isEn ? "en" : "zh-CN"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#000000">
<meta name="description" content="${esc(pageDesc)}">${headMetaSeo}
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(pageTitle)}">
<meta property="og:description" content="${esc(pageDesc)}">
<meta property="og:image" content="${esc(ogCoverUrl)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(pageTitle)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pageTitle)}">
<meta name="twitter:description" content="${esc(pageDesc)}">
<meta name="twitter:image" content="${esc(ogCoverUrl)}">
${headIconHtml}
<title>${esc(pageTitle)}</title>${headJsonLd}
${styleBlock}
</head>
<body>
<a class="skip-link" href="#main-content" ${biAttr("跳至主要内容", "Skip to main content")}>${biText("跳至主要内容", "Skip to main content")}</a>

<nav ${biAria("主导航", "Main navigation")}>
  <div class="nav-in">
    <a class="brand" href="#top">${avatarImg("", false)}${esc(meta.author)}</a>
    <div class="nav-links">
${site.nav.map((n) => `      <a href="${esc(n.href)}" ${biAttr(n.zh, n.en)}>${biText(n.zh, n.en)}</a>`).join("\n")}
    </div>
    <div class="nav-right">
      <button type="button" class="lang-btn" data-lang-toggle aria-label="${isEn ? "切换为中文" : "Switch to English"}">${isEn ? "中文" : "EN"}</button>
      <a class="nav-gh" href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mobileMenu" ${biAria("打开菜单", "Open menu")}><span></span></button>
    </div>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu" ${biAria("移动端菜单", "Mobile menu")}>
${site.nav
  .map((n) => {
    const mobileEn = n.href === "#projects" ? "All projects" : n.en;
    return `  <a href="${esc(n.href)}"><span ${biAttr(n.zh, mobileEn)}>${biText(n.zh, mobileEn)}</span><span class="chev"></span></a>`;
  })
  .join("\n")}
  <a href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span class="chev"></span></a>
</div>

<header class="hero" id="top">
  <div class="wrap hero-in">
    <div class="hero-id">${avatarImg(isEn ? `${meta.author}'s GitHub avatar` : `${meta.author} 的 GitHub 头像`, false)}<span><b>${esc(meta.author)}</b> · <span ${biAttr(hero.idBadgeZh, hero.idBadgeEn)}>${biText(hero.idBadgeZh, hero.idBadgeEn)}</span></span></div>
    <h1><span class="line" ${biAttr(hero.h1Line1Zh, hero.h1Line1En)}>${biText(hero.h1Line1Zh, hero.h1Line1En)}</span><span class="line dim" ${biAttr(hero.h1Line2Zh, hero.h1Line2En)}>${biText(hero.h1Line2Zh, hero.h1Line2En)}</span></h1>
    <p class="hero-sub" ${biAttr(hero.subZh, hero.subEn)}>${biText(hero.subZh, hero.subEn)}</p>
    <div class="hero-cta">
      <a class="btn btn-lg" href="#featured" ${biAttr(hero.ctaPrimaryZh, hero.ctaPrimaryEn)}>${biText(hero.ctaPrimaryZh, hero.ctaPrimaryEn)}</a>
      <a class="btn btn-lg btn-ghost" href="#contact"><span ${biAttr(hero.ctaSecondaryZh, hero.ctaSecondaryEn)}>${biText(hero.ctaSecondaryZh, hero.ctaSecondaryEn)}</span><span class="chev"></span></a>
    </div>
    <div class="hero-lines" ${biAria("四条能力线", "Four capability lines")}>
${hero.lines.map((l) => `      <span ${biAttr(l.zh, l.en)}>${biText(l.zh, l.en)}</span>`).join("")}
    </div>

    <div class="orch" ${biAria("BatonHook 编排示意", "BatonHook diagram")}>
      <div class="orch-bar"><i></i><i></i><i></i><span>${esc(orch.barTitle)}</span></div>
      <div class="orch-flow">
        <div class="node"><small ${biAttr(orch.flagship.tagZh, orch.flagship.tagEn)}>${biText(orch.flagship.tagZh, orch.flagship.tagEn)}</small><b ${biAttr(orch.flagship.titleZh, orch.flagship.titleEn)}>${biText(orch.flagship.titleZh, orch.flagship.titleEn)}</b><p ${biAttr(orch.flagship.descZh, orch.flagship.descEn)}>${biText(orch.flagship.descZh, orch.flagship.descEn)}</p></div>
        <div class="flow-arrow" aria-hidden="true">→</div>
        <div class="workers">
${orch.workers
  .map(
    (w) =>
      `          <div class="node"><small>${esc(w.tag)}</small><b ${biAttr(w.titleZh, w.titleEn)}>${biText(w.titleZh, w.titleEn)}</b><p ${biAttr(w.descZh, w.descEn)}>${biText(w.descZh, w.descEn)}</p></div>`
  )
  .join("\n")}
        </div>
      </div>
      <div class="orch-foot"><span><b>${esc(orch.foot.ver)}</b> · ${esc(orch.foot.date)}</span><span ${biAttr(orch.foot.capZh, orch.foot.capEn)}>${biText(orch.foot.capZh, orch.foot.capEn)}</span><span ${biAttr(orch.foot.pkgZh, orch.foot.pkgEn)}>${biText(orch.foot.pkgZh, orch.foot.pkgEn)}</span><button type="button" class="orch-link" data-open-project="${esc(orch.projectId)}"><span ${biAttr(orch.ctaZh, orch.ctaEn)}>${biText(orch.ctaZh, orch.ctaEn)}</span><span class="chev"></span></button></div>
    </div>
  </div>
</header>

<div class="stats" ${biAria("关键指标", "Key numbers")}>
  <div class="wrap stats-in">
${site.stats
  .map(
    (s) =>
      `    <div class="stat"><b>${esc(s.value)}</b><span ${biAttr(s.zh, s.en)}>${biText(s.zh, s.en)}</span></div>`
  )
  .join("\n")}
  </div>
</div>

<main id="main-content">
<!-- 关于我 -->
<section class="sec about-sec" id="about">
  <div class="wrap">
    <div class="about-grid">
      <div class="about-id rv">
        ${avatarImg(isEn ? `${meta.author}'s GitHub avatar` : `${meta.author} 的 GitHub 头像`, true, 'width="403" height="403"')}
        <div>
          <h2>${esc(meta.author)}</h2>
          <p class="handle">GitHub · ${esc(meta.handle)}</p>
        </div>
        <span class="open"><i aria-hidden="true"></i><span ${biAttr(about.openBadgeZh, about.openBadgeEn)}>${biText(about.openBadgeZh, about.openBadgeEn)}</span></span>
      </div>
      <div class="about-body rv">
        <p class="eyebrow" ${biAttr(about.eyebrowZh, about.eyebrowEn)}>${biText(about.eyebrowZh, about.eyebrowEn)}</p>
        <p class="positioning" ${biAttr(about.headingZh, about.headingEn)}>${biText(about.headingZh, about.headingEn)}</p>
${about.paragraphs.map((p) => `        <p ${biAttr(p.zh, p.en)}>${biHtml(p.zh, p.en)}</p>`).join("\n")}
        <div class="chips">
${about.chips
  .map((c) =>
    c.en === c.zh
      ? `          <span>${esc(c.zh)}</span>`
      : `          <span ${biAttr(c.zh, c.en)}>${biText(c.zh, c.en)}</span>`
  )
  .join("")}
        </div>
        <div class="now">
          <div class="now-head"><span class="now-badge" ${biAttr(about.nowBadgeZh, about.nowBadgeEn)}>${biText(about.nowBadgeZh, about.nowBadgeEn)}</span><span class="now-date">${esc(about.nowDate)}</span></div>
          <ul>
${about.nowItems.map((item) => `            <li ${biAttr(item.zh, item.en)}>${biText(item.zh, item.en)}</li>`).join("\n")}
            <li ${biAttr("年级与专业方向：大三 · 智能科学与技术专业", "Grade & Major: Junior (3rd-year) · Intelligent Science and Technology")}>${biText("年级与专业方向：大三 · 智能科学与技术专业", "Grade & Major: Junior (3rd-year) · Intelligent Science and Technology")}</li>
          </ul>
          <div class="now-foot"><span ${biAttr(about.locationZh, about.locationEn)}>${biText(about.locationZh, about.locationEn)}</span><b ${biAttr(about.nowNoteZh, about.nowNoteEn)}>${biText(about.nowNoteZh, about.nowNoteEn)}</b></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- 精选 -->
<section class="sec" id="featured">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("精选项目", "FEATURED PROJECTS")}>${biText("精选项目", "FEATURED PROJECTS")}</p>
        <h2 ${biAttr("先看这五件。", "Start with these five.")}>${biText("先看这五件。", "Start with these five.")}</h2>
        <p ${biAttr("覆盖 AI Agent 编排与体验、Linux 桌面终端、HarmonyOS NEXT 原生应用与桌面 Shell 五个方向。点开任意卡片可看架构拆解与克隆命令。", "Five representative projects spanning AI Agent orchestration and experience, Linux desktop tooling, a native HarmonyOS NEXT app, and a desktop shell. Open any card for the architecture breakdown and clone command.")}>${biText("覆盖 AI Agent 编排与体验、Linux 桌面终端、HarmonyOS NEXT 原生应用与桌面 Shell 五个方向。点开任意卡片可看架构拆解与克隆命令。", "Five representative projects spanning AI Agent orchestration and experience, Linux desktop tooling, a native HarmonyOS NEXT app, and a desktop shell. Open any card for the architecture breakdown and clone command.")}</p>
      </div>
      <a class="more" href="#projects"><span ${biAttr("全部 8 个项目", "All 8 projects")}>${biText("全部 8 个项目", "All 8 projects")}</span><span class="chev"></span></a>
    </div>

${featuredHtmlParts.join("\n\n")}
  </div>
</section>

<!-- 真机画廊（舞台式） -->
<section class="sec gallery-sec" id="gallery">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("真机画廊", "REAL-DEVICE GALLERY")}>${biText("真机画廊", "REAL-DEVICE GALLERY")}</p>
        <h2 ${biAttr("长这样，不是概念图。", "This is what it looks like. Not concept art.")}>${biText("长这样，不是概念图。", "This is what it looks like. Not concept art.")}</h2>
        <p ${biAttr("全部取自各仓库的真实界面截图与实测图：Pankin 各模块、Guise 主题、EmbedLab UI 2.0 双主题界面、Quickshell 视觉基准、ArchLab 实测图。点击舞台可放大。", "Real screenshots and measured figures from the repositories: Pankin modules, Guise themes, EmbedLab UI 2.0 in both themes, Quickshell visual benchmarks, ArchLab measurements. Click the stage to enlarge.")}>${biText("全部取自各仓库的真实界面截图与实测图：Pankin 各模块、Guise 主题、EmbedLab UI 2.0 双主题界面、Quickshell 视觉基准、ArchLab 实测图。点击舞台可放大。", "Real screenshots and measured figures from the repositories: Pankin modules, Guise themes, EmbedLab UI 2.0 in both themes, Quickshell visual benchmarks, ArchLab measurements. Click the stage to enlarge.")}</p>
      </div>
    </div>
    <div class="stage-shell rv">
    <div class="stage">
      <div class="stage-view" id="stageView">
        <img id="stageImg" ${stageImgAttr} alt="">
        <div class="phone-trio" id="phoneTrio"></div>
        <div class="phone-hint" aria-hidden="true"><span ${biAttr("横向滑动查看三张界面", "Swipe sideways for all three screens")}>${biText("横向滑动查看三张界面", "Swipe sideways for all three screens")}</span><span class="phone-progress"><i id="phoneProgressThumb"></i></span></div>
        <button type="button" class="stage-zoom-btn" id="stageZoomBtn" ${biAria(uiZh.enlarge, uiEn.enlarge)}><span ${biAttr(uiZh.zoomImage, uiEn.zoomImage)}>${biText(uiZh.zoomImage, uiEn.zoomImage)}</span></button>
      </div>
      <div class="stage-cap">
        <div>
          <h3 id="stageTitle">${biText(firstGallery.zh.t, firstGallery.en.t)}</h3>
          <p id="stageDesc">${biText(firstGallery.zh.d, firstGallery.en.d)}</p>
        </div>
        <div class="stage-nav">
          <span class="stage-count" id="stageCount" aria-live="polite">1 / ${site.gallery.length}</span>
          <button type="button" class="round-btn prev" id="stagePrev" ${biAria(uiZh.prev, uiEn.prev)}><span class="chev"></span></button>
          <button type="button" class="round-btn" id="stageNext" ${biAria(uiZh.next, uiEn.next)}><span class="chev"></span></button>
        </div>
      </div>
    </div>
    <div class="thumbs" id="stageThumbs" ${biAria("画廊缩略图", "Gallery thumbnails")}></div>
    </div>
  </div>
</section>

<!-- 最近在做 -->
<section class="sec timeline-sec" id="updates">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("最近在做", "RECENT WORK")}>${biText("最近在做", "RECENT WORK")}</p>
        <h2 ${biAttr("持续出货中。", "Shipping, continuously.")}>${biText("持续出货中。", "Shipping, continuously.")}</h2>
        <p ${biAttr("近三个月的发布记录，版本号后面都有真实的机制变化。", "Release history from the last three months — every version number comes with a real mechanism change behind it.")}>${biText("近三个月的发布记录，版本号后面都有真实的机制变化。", "Release history from the last three months — every version number comes with a real mechanism change behind it.")}</p>
      </div>
      <a class="more" href="#notes"><span ${biAttr("看架构笔记", "Read architecture notes")}>${biText("看架构笔记", "Read architecture notes")}</span><span class="chev"></span></a>
    </div>
    <ol class="tl" id="updatesTimeline">
${updatesHtml}
    </ol>
    <div class="tl-toggle-wrap" id="tlToggleWrap" hidden>
      <button type="button" class="tl-toggle" id="tlToggle" aria-expanded="false" aria-controls="updatesTimeline"></button>
    </div>
  </div>
</section>

<!-- 工程信条 -->
<section class="sec banner" id="method">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("工程信条", "ENGINEERING CREED")}>${biText("工程信条", "ENGINEERING CREED")}</p>
        <h2 ${biAttr("四条信条，都有出厂证据。", "Four principles, each with shipping evidence.")}>${biText("四条信条，都有出厂证据。", "Four principles, each with shipping evidence.")}</h2>
        <p ${biAttr("不是挂在墙上的口号——每一条都对应一个已经在跑的机制，点开仓库就能核对。", "Not slogans on a wall — each one maps to a mechanism already running, verifiable in the repository.")}>${biText("不是挂在墙上的口号——每一条都对应一个已经在跑的机制，点开仓库就能核对。", "Not slogans on a wall — each one maps to a mechanism already running, verifiable in the repository.")}</p>
      </div>
    </div>
    <div class="principles">
${creedHtml}
    </div>
  </div>
</section>

<!-- 架构笔记 -->
<section class="sec notes-sec" id="notes">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("架构笔记", "ARCHITECTURE NOTES")}>${biText("架构笔记", "ARCHITECTURE NOTES")}</p>
        <h2 ${biAttr("把取舍写下来。", "Decisions, written down.")}>${biText("把取舍写下来。", "Decisions, written down.")}</h2>
        <p ${biAttr("三篇来自真实项目的工程复盘——为什么用钩子替代提示词、GNOME 50 高分屏保留区怎么做、真机机械臂的安全防线如何落地。点开即可阅读全文。", "Three engineering retrospectives from real projects — why hooks instead of prompts, how HiDPI struts work on GNOME 50, and the dry-run safety line for a real robot arm.")}>${biText("三篇来自真实项目的工程复盘——为什么用钩子替代提示词、GNOME 50 高分屏保留区怎么做、真机机械臂的安全防线如何落地。点开即可阅读全文。", "Three engineering retrospectives from real projects — why hooks instead of prompts, how HiDPI struts work on GNOME 50, and the dry-run safety line for a real robot arm.")}</p>
      </div>
    </div>
    <div class="notes" id="notesGrid">${notesHtml}</div>
  </div>
</section>

<!-- 全部项目 -->
<section class="sec" id="projects">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow" ${biAttr("全部项目", "ALL PROJECTS")}>${biText("全部项目", "ALL PROJECTS")}</p>
        <h2 ${biAttr("八个项目，一条主线。", "Eight projects, one main line.")}>${biText("八个项目，一条主线。", "Eight projects, one main line.")}</h2>
        <p ${biAttr("从编排引擎到机械臂真机闭环，按价值排序，版本与日期以代码和 Release 为准。点筛选按能力线查看，点详情看架构拆解。", "From the orchestration engine to the real-robot loop, ranked by value; versions and dates follow the code and releases. Filter by capability line, or open a project for its breakdown.")}>${biText("从编排引擎到机械臂真机闭环，按价值排序，版本与日期以代码和 Release 为准。点筛选按能力线查看，点详情看架构拆解。", "From the orchestration engine to the real-robot loop, ranked by value; versions and dates follow the code and releases. Filter by capability line, or open a project for its breakdown.")}</p>
      </div>
      <a class="more" href="${esc(meta.reposUrl)}" target="_blank" rel="noopener noreferrer"><span ${biAttr("GitHub 全部仓库", "All GitHub repositories")}>${biText("GitHub 全部仓库", "All GitHub repositories")}</span><span class="chev"></span></a>
    </div>

    <div class="filters" role="group" ${biAria("按能力线筛选项目", "Filter projects by capability")}>
      <button type="button" data-filter="all" aria-pressed="true" ${biAttr("全部", "All")}>${biText("全部", "All")}</button>
      <button type="button" data-filter="agent" aria-pressed="false">Agent</button>
      <button type="button" data-filter="desktop" aria-pressed="false" ${biAttr("桌面", "Desktop")}>${biText("桌面", "Desktop")}</button>
      <button type="button" data-filter="embedded" aria-pressed="false" ${biAttr("嵌入式与机器人", "Embedded & Robotics")}>${biText("嵌入式与机器人", "Embedded & Robotics")}</button>
      <button type="button" data-filter="research" aria-pressed="false" ${biAttr("研究", "Research")}>${biText("研究", "Research")}</button>
    </div>

    <div class="index" id="projectIndex">
${projectIndexHtml}

      <p class="empty" id="emptyState" ${biAttr("这个分类下暂时没有项目。", "No projects in this category yet.")}>${biText("这个分类下暂时没有项目。", "No projects in this category yet.")}</p>
    </div>
  </div>
</section>

<!-- 工具箱 /uses -->
<section class="sec uses-sec" id="uses">
  <div class="wrap">
    <div class="sec-head">
      <div class="rv">
        <p class="eyebrow">/USES</p>
        <h2 ${biAttr("工具箱。", "The toolbox behind the work.")}>${biText("工具箱。", "The toolbox behind the work.")}</h2>
        <p ${biAttr("操作系统与窗口管理、开发与 AI 协同工作流、硬件算力与端侧平台——这些项目真实的构建与运行环境。", "Operating systems, the AI-collaboration workflow, and the hardware these projects are actually built and run on.")}>${biText("操作系统与窗口管理、开发与 AI 协同工作流、硬件算力与端侧平台——这些项目真实的构建与运行环境。", "Operating systems, the AI-collaboration workflow, and the hardware these projects are actually built and run on.")}</p>
      </div>
    </div>
    <div class="uses" id="usesGrid">${usesHtml}</div>
  </div>
</section>

<!-- 联系 -->
<section class="sec contact-sec" id="contact">
  <div class="wrap">
    <div class="contact-in rv">
      <p class="eyebrow" ${biAttr(contact.eyebrowZh, contact.eyebrowEn)}>${biText(contact.eyebrowZh, contact.eyebrowEn)}</p>
      <h2 ${biAttr(contact.headingZh, contact.headingEn)}>${biHtml(contact.headingZh, contact.headingEn)}</h2>
      <p ${biAttr(contact.descZh, contact.descEn)}>${biText(contact.descZh, contact.descEn)}</p>
      <div class="connect-tags">
${contact.tags.map((t) => `        <span ${biAttr(t.zh, t.en)}>${biText(t.zh, t.en)}</span>`).join("")}
      </div>
      <p class="contact-mail"><a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a></p>
      <div class="contact-actions">
        <a class="btn btn-lg" href="mailto:${esc(meta.email)}" ${biAttr(contact.sendBtnZh, contact.sendBtnEn)}>${biText(contact.sendBtnZh, contact.sendBtnEn)}</a>
        <button type="button" class="btn btn-lg btn-light" id="copyEmail" data-email="${esc(meta.email)}" ${biAttr(contact.copyBtnZh, contact.copyBtnEn)}>${biText(contact.copyBtnZh, contact.copyBtnEn)}</button>
        <a class="btn btn-lg btn-ghost" href="${esc(meta.githubUrl)}" target="_blank" rel="noopener noreferrer"><span ${biAttr(contact.githubBtnZh, contact.githubBtnEn)}>${biText(contact.githubBtnZh, contact.githubBtnEn)}</span><span class="chev"></span></a>
        <button type="button" class="btn btn-lg btn-ghost" id="printResumeBtn" ${biAttr(contact.printBtnZh, contact.printBtnEn)}>${biText(contact.printBtnZh, contact.printBtnEn)}</button>${isStandalone ? "" : `\n        <!-- TODO: 放入 assets/resume.pdf 后取消下方注释即可启用下载一页式简历按钮 -->\n        <!-- <a class="btn btn-lg btn-ghost" href="${esc(prefix)}assets/resume.pdf" download ${biAttr("下载一页式简历 (PDF)", "Download 1-page Resume (PDF)")}>${biText("下载一页式简历 (PDF)", "Download 1-page Resume (PDF)")}</a> -->`}
      </div>
      <p class="copy-note" id="copyNote" aria-live="polite"></p>
    </div>
  </div>
</section>
</main>

<footer>
  <div class="wrap">
    <p class="foot-note" ${biAttr(`项目版本与数据同步自各仓库最新代码与 Release（更新于 ${meta.verifiedDate}）。进行中项目与受平台限制的边界已在文中如实标注。`, `Versions and metrics are synced from each repository’s latest code and releases (updated ${meta.verifiedDate}). In-progress work and platform limits are noted as such.`)}>${biText(`项目版本与数据同步自各仓库最新代码与 Release（更新于 ${meta.verifiedDate}）。进行中项目与受平台限制的边界已在文中如实标注。`, `Versions and metrics are synced from each repository’s latest code and releases (updated ${meta.verifiedDate}). In-progress work and platform limits are noted as such.`)}</p>
    <div class="foot-cols">
      <div>
        <div class="foot-brand">${avatarImg("", true)}${esc(meta.author)}</div>
        <p ${biAttr("中山大学深圳校区在读。以系统工程，连接智能体与物理世界。", "Student at Sun Yat-sen University, Shenzhen Campus. Systems engineering that connects agents with the physical world.")}>${biText("中山大学深圳校区在读。以系统工程，连接智能体与物理世界。", "Student at Sun Yat-sen University, Shenzhen Campus. Systems engineering that connects agents with the physical world.")}</p>
        <p style="margin-top:10px"><a href="mailto:${esc(meta.email)}">${esc(meta.email)}</a></p>
      </div>
      <div>
        <h4 ${biAttr("精选", "Featured")}>${biText("精选", "Featured")}</h4>
        <ul>
${footerFeatured.map((p) => `          <li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`).join("\n")}
        </ul>
      </div>
      <div>
        <h4 ${biAttr("更多项目", "More projects")}>${biText("更多项目", "More projects")}</h4>
        <ul>
${footerMore.map((p) => `          <li><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a></li>`).join("\n")}
        </ul>
      </div>
      <div>
        <h4 ${biAttr("链接", "Links")}>${biText("链接", "Links")}</h4>
        <ul>
          <li><a href="#about" ${biAttr("关于我", "About")}>${biText("关于我", "About")}</a></li>
          <li><a href="#notes" ${biAttr("架构笔记", "Architecture notes")}>${biText("架构笔记", "Architecture notes")}</a></li>
          <li><a href="#uses" ${biAttr("工具箱", "Uses")}>${biText("工具箱", "Uses")}</a></li>
          <li><a href="#contact" ${biAttr("联系", "Contact")}>${biText("联系", "Contact")}</a></li>
          <li><a href="${esc(meta.reposUrl)}" target="_blank" rel="noopener noreferrer" ${biAttr("全部仓库", "All repositories")}>${biText("全部仓库", "All repositories")}</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-base">
      <span>${esc(meta.author)} · ${esc(meta.handle)} · <span ${biAttr(about.locationZh, about.locationEn)}>${biText(about.locationZh, about.locationEn)}</span></span>
      <button type="button" class="foot-lang" data-lang-toggle aria-label="${isEn ? "切换为中文" : "Switch to English"}">EN / 中文</button>
      <a href="#top" ${biAttr("回到顶部", "Back to top")}>${biText("回到顶部", "Back to top")}</a>
    </div>
  </div>
</footer>

<!-- 项目 / 笔记弹窗 -->
<div class="overlay" id="sheetOverlay" role="dialog" aria-modal="true" aria-labelledby="sheetTitle" hidden>
  <div class="sheet" id="sheetBox">
    <button type="button" class="close" id="sheetClose" ${biAria(uiZh.close, uiEn.close)}>✕</button>
    <div id="sheetContent"></div>
  </div>
</div>

<!-- Lightbox -->
<div class="overlay lightbox" id="lightbox" role="dialog" aria-modal="true" ${biAria("图片放大查看", "Enlarged image view")} hidden>
  <button type="button" class="lb-close" id="lbClose" ${biAria(uiZh.close, uiEn.close)}>✕</button>
  <div class="lb-view" id="lbView"><img id="lbImg" ${lbImgAttr} alt=""></div>
  <div class="lb-cap"><b id="lbTitle"></b><p id="lbDesc"></p></div>
  <div class="lb-bar">
    <button type="button" class="round-btn prev" id="lbPrev" ${biAria(uiZh.prev, uiEn.prev)}><span class="chev"></span></button>
    <span class="lb-count" id="lbCount"></span>
    <button type="button" class="round-btn" id="lbNext" ${biAria(uiZh.next, uiEn.next)}><span class="chev"></span></button>
  </div>
</div>

${scriptBlock}
</body>
</html>
`;
}
