const app = document.getElementById("app");
const crumb = document.getElementById("crumb");
const drawer = document.getElementById("drawer");
const mask = document.getElementById("mask");
const drawerNav = document.getElementById("drawerNav");

const PROGRESS_KEY = "stu-progress-v1";
const LAST_KEY = "stu-last-v1";

let catalog = null;
let staticMode = false;
let searchIndex = null;
let vocab = null;
let gloss = null;
let activeToken = "";

const KIND_LABEL = {
  cloze: "完形",
  reading: "阅读",
  new_type: "新题型",
  translation: "翻译",
  writing: "写作",
};

async function readJson(url) {
  const res = await fetch(url, { cache: "no-store" });
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.includes("json")) return null;
  return res.json();
}

function progressMap() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveProgress(map) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
}

function markRead(path) {
  const map = progressMap();
  map[path] = Date.now();
  saveProgress(map);
  localStorage.setItem(LAST_KEY, path);
}

function isRead(path) {
  return Boolean(progressMap()[path]);
}

function lastPath() {
  return localStorage.getItem(LAST_KEY) || "";
}

async function loadCatalog() {
  if (catalog) return catalog;
  catalog = await readJson("api/catalog");
  if (!catalog) {
    catalog = await readJson("data/catalog.json");
    staticMode = true;
  }
  if (!catalog) throw new Error("目录加载失败");
  renderDrawer();
  return catalog;
}

function setCrumb(text) {
  crumb.textContent = text;
}

function setTab(name) {
  document.querySelectorAll(".tabbar a").forEach((link) => {
    link.classList.toggle("active", link.dataset.tab === name);
  });
}

function openDrawer(open) {
  drawer.hidden = !open;
  mask.hidden = !open;
}

function docHref(path) {
  return `#/read?path=${encodeURIComponent(path)}`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countDocs(subject) {
  let total = subject.docs.length;
  for (const group of subject.groups) {
    if (group.type === "chapter") total += group.docs.length;
    else {
      total += (group.docs || []).length;
      for (const chapter of group.chapters || []) total += chapter.docs.length;
    }
  }
  return total;
}

function readCount(paths) {
  return paths.filter(isRead).length;
}

function subjectPaths(subject) {
  const paths = subject.docs.map((doc) => doc.path);
  for (const group of subject.groups) {
    if (group.type === "chapter") paths.push(...group.docs.map((doc) => doc.path));
    else {
      paths.push(...(group.docs || []).map((doc) => doc.path));
      for (const chapter of group.chapters || []) {
        paths.push(...chapter.docs.map((doc) => doc.path));
      }
    }
  }
  return paths;
}

function renderDocLinks(docs) {
  return docs
    .map((doc) => {
      const done = isRead(doc.path) ? " done" : "";
      return `<a class="doc-link${done}" href="${docHref(doc.path)}"><strong>${escapeHtml(doc.title)}</strong><small>${escapeHtml(doc.kind)}</small></a>`;
    })
    .join("");
}

function renderHome() {
  const last = lastPath();
  const lastItem = catalog.flat.find((item) => item.path === last);
  const done = catalog.flat.filter((item) => isRead(item.path)).length;
  const pct = catalog.count ? Math.round((done / catalog.count) * 100) : 0;
  app.innerHTML = `
    <section class="hero">
      <h1>按章往下学</h1>
      <p>${
        staticMode
          ? "出门用手机流量也能打开。电脑上改完讲义后，再发布一次即可更新。"
          : "讲义直接读取当前文件夹。电脑上改完 Markdown，手机刷新就能看到。"
      }</p>
      <div class="progress-bar"><i style="width:${pct}%"></i></div>
      <p class="muted">已读 ${done} / ${catalog.count}，完成 ${pct}%</p>
      ${
        lastItem
          ? `<p style="margin-top:14px"><a class="primary" href="${docHref(lastItem.path)}">继续：${escapeHtml(lastItem.title)}</a></p>`
          : ""
      }
      <p style="margin-top:10px"><a class="primary ghost" href="#/words">去背单词</a></p>
    </section>
    <section class="grid subjects">
      ${catalog.subjects
        .map((subject) => {
          const paths = subjectPaths(subject);
          return `<a class="card" href="#/subject/${encodeURIComponent(subject.id)}">
            <h2>${escapeHtml(subject.title)}</h2>
            <p>${readCount(paths)} / ${paths.length} 篇已读</p>
          </a>`;
        })
        .join("")}
    </section>
  `;
  setCrumb("选择科目后按章阅读");
  setTab("home");
}

function renderSubject(id) {
  const subject = catalog.subjects.find((item) => item.id === id);
  if (!subject) {
    app.innerHTML = `<section class="panel"><p style="padding:16px">没有这个科目。</p></section>`;
    return;
  }
  const blocks = [];
  if (subject.docs.length) {
    blocks.push(`<section class="panel"><h2>总览</h2>${renderDocLinks(subject.docs)}</section>`);
  }
  for (const group of subject.groups) {
    if (group.type === "chapter") {
      blocks.push(`<section class="panel"><h2>${escapeHtml(group.title)}</h2>${renderDocLinks(group.docs)}</section>`);
    } else {
      if (group.docs && group.docs.length) {
        blocks.push(`<section class="panel"><h2>${escapeHtml(group.title)}</h2>${renderDocLinks(group.docs)}</section>`);
      }
      for (const chapter of group.chapters || []) {
        blocks.push(
          `<section class="panel"><h2>${escapeHtml(group.title)} · ${escapeHtml(chapter.title)}</h2>${renderDocLinks(chapter.docs)}</section>`
        );
      }
    }
  }
  app.innerHTML = blocks.join("");
  setCrumb(subject.title);
  setTab("toc");
}

function renderToc() {
  app.innerHTML = catalog.subjects
    .map(
      (subject) =>
        `<a class="card" style="margin-bottom:12px" href="#/subject/${encodeURIComponent(subject.id)}"><h2>${escapeHtml(subject.title)}</h2><p>${countDocs(subject)} 篇</p></a>`
    )
    .join("");
  setCrumb("全部科目");
  setTab("toc");
}

function foldQuiz(root) {
  const headings = [...root.querySelectorAll("h2")];
  for (const heading of headings) {
    if (!heading.textContent.includes("自测")) continue;
    const details = document.createElement("details");
    details.className = "quiz";
    const summary = document.createElement("summary");
    summary.textContent = "自测题，点开后再看";
    const body = document.createElement("div");
    body.className = "quiz-body";
    let node = heading.nextSibling;
    heading.replaceWith(details);
    details.append(summary, body);
    while (node && !(node.nodeType === 1 && node.tagName === "H2")) {
      const next = node.nextSibling;
      body.append(node);
      node = next;
    }
  }
}

function resolveDocPath(currentPath, href) {
  const base = currentPath.split("/").slice(0, -1).join("/");
  if (href.startsWith("/")) return href.slice(1);
  return decodeURIComponent(new URL(href, `https://local/${base}/`).pathname.slice(1));
}

function rewriteLinks(root, currentPath) {
  root.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (!href.endsWith(".md")) return;
    link.setAttribute("href", docHref(resolveDocPath(currentPath, href)));
  });
  root.querySelectorAll("code").forEach((code) => {
    const name = code.textContent.trim();
    if (!/^[\w.\u4e00-\u9fff\-]+\.md$/.test(name) && !name.includes(".md")) return;
    if (!name.endsWith(".md")) return;
    const link = document.createElement("a");
    link.href = docHref(resolveDocPath(currentPath, name));
    link.textContent = name.replace(/\.md$/, "");
    code.replaceWith(link);
  });
}

async function renderReader(path) {
  app.innerHTML = `<section class="reader"><p class="muted">正在打开讲义…</p></section>`;
  let doc = staticMode ? null : await readJson(`api/doc?path=${encodeURIComponent(path)}`);
  if (!doc) {
    const item = catalog.flat.find((entry) => entry.path === path);
    if (item?.id) doc = await readJson(`data/docs/${item.id}.json`);
  }
  if (!doc) {
    app.innerHTML = `<section class="reader"><p>这篇讲义打不开。</p></section>`;
    return;
  }
  markRead(doc.path);
  const prev = doc.prev
    ? `<a class="ghost" href="${docHref(doc.prev.path)}">上一份</a>`
    : `<span class="empty">上一份</span>`;
  const next = doc.next
    ? `<a href="${docHref(doc.next.path)}">下一份</a>`
    : `<span class="empty">下一份</span>`;
  app.innerHTML = `
    <article class="reader" id="reader">${doc.html}</article>
    <nav class="pager">${prev}${next}</nav>
  `;
  const reader = document.getElementById("reader");
  foldQuiz(reader);
  rewriteLinks(reader, doc.path);
  const where = [doc.current?.subject, doc.current?.group, doc.current?.chapter]
    .filter(Boolean)
    .join(" · ");
  setCrumb(where || doc.title);
  setTab("toc");
  window.scrollTo(0, 0);
}

function renderSearch(query = "") {
  app.innerHTML = `
    <form class="search-box" id="searchForm">
      <input id="searchInput" name="q" value="${escapeHtml(query)}" placeholder="搜知识点、公式或大纲编号" />
      <button class="primary" type="submit">搜索</button>
    </form>
    <section class="panel" id="searchResult"><p style="padding:16px" class="muted">输入关键字后搜索全部讲义。</p></section>
  `;
  setCrumb("搜索讲义");
  setTab("search");
  const form = document.getElementById("searchForm");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const q = document.getElementById("searchInput").value.trim();
    location.hash = `#/search?q=${encodeURIComponent(q)}`;
  });
  if (query) runSearch(query);
}

function searchStatic(query) {
  const q = query.trim().toLowerCase();
  const hits = [];
  if (!q || !searchIndex) return hits;
  for (const item of searchIndex) {
    const hay = `${item.title}\n${item.subject}\n${item.group}\n${item.chapter}\n${item.text}`.toLowerCase();
    if (!hay.includes(q)) continue;
    const plainAt = item.text.toLowerCase().indexOf(q);
    const start = Math.max(0, (plainAt < 0 ? 0 : plainAt) - 24);
    hits.push({
      path: item.path,
      title: item.title,
      subject: item.subject,
      group: item.group,
      chapter: item.chapter,
      snippet: item.text.slice(start, start + 88),
    });
    if (hits.length >= 40) break;
  }
  return hits;
}

async function runSearch(query) {
  const box = document.getElementById("searchResult");
  box.innerHTML = `<p style="padding:16px" class="muted">正在搜索…</p>`;
  let data = staticMode ? null : await readJson(`api/search?q=${encodeURIComponent(query)}`);
  if (!data) {
    if (!searchIndex) searchIndex = (await readJson("data/search.json")) || [];
    data = { q: query, hits: searchStatic(query) };
  }
  if (!data.hits.length) {
    box.innerHTML = `<p style="padding:16px">没有找到“${escapeHtml(query)}”。</p>`;
    return;
  }
  box.innerHTML = data.hits
    .map(
      (hit) => `<a class="hit" href="${docHref(hit.path)}"><strong>${escapeHtml(hit.title)}</strong><span>${escapeHtml(
        [hit.subject, hit.group, hit.chapter].filter(Boolean).join(" · ")
      )} · ${escapeHtml(hit.snippet)}</span></a>`
    )
    .join("");
}

function renderProgress() {
  const map = progressMap();
  const unread = catalog.flat.filter((item) => !map[item.path]);
  app.innerHTML = `
    <section class="hero">
      <h1>阅读进度</h1>
      <p>打开一篇讲义后，会记为已读。进度只保存在这台设备的浏览器里。</p>
    </section>
    <section class="panel">
      <h2>还没读</h2>
      ${
        unread.length
          ? unread
              .slice(0, 30)
              .map(
                (item) =>
                  `<a class="doc-link" href="${docHref(item.path)}"><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.subject)}</small></a>`
              )
              .join("")
          : `<p style="padding:16px">全部讲义都已打开过。</p>`
      }
    </section>
  `;
  setCrumb("本机进度");
  setTab("progress");
}

async function loadVocab() {
  if (vocab) return vocab;
  vocab = await readJson("data/vocab.json");
  if (!vocab) throw new Error("单词表加载失败");
  return vocab;
}

async function loadGloss() {
  if (gloss) return gloss;
  gloss = await readJson("data/gloss.json");
  if (!gloss) gloss = { words: {}, forms: {} };
  return gloss;
}

function hideGlossTip() {
  const tip = document.getElementById("glossTip");
  if (tip) tip.hidden = true;
  document.querySelectorAll(".token.active").forEach((node) => node.classList.remove("active"));
  activeToken = "";
}

function resolveLemma(raw) {
  if (!raw) return "";
  if (gloss?.words?.[raw]) return raw;
  if (gloss?.forms?.[raw]) return gloss.forms[raw];
  if (raw.endsWith("'s")) return resolveLemma(raw.slice(0, -2));
  if (raw.endsWith("ies") && raw.length > 4) return resolveLemma(`${raw.slice(0, -3)}y`);
  if (raw.endsWith("es") && raw.length > 3) return resolveLemma(raw.slice(0, -2));
  if (raw.endsWith("s") && raw.length > 2) return resolveLemma(raw.slice(0, -1));
  return raw;
}

function lookupToken(token) {
  const raw = String(token || "").toLowerCase().replace(/’/g, "'");
  const lemma = resolveLemma(raw) || raw;
  const entry = gloss?.words?.[raw] || gloss?.words?.[lemma] || null;
  return {
    word: token,
    lemma,
    meaning: entry?.m || "",
    ipa: entry?.i || "",
    senses: entry?.s || null,
  };
}

function placeGlossTip(anchor) {
  const tip = document.getElementById("glossTip");
  const rect = anchor.getBoundingClientRect();
  tip.hidden = false;
  const width = tip.offsetWidth || 160;
  const height = tip.offsetHeight || 44;
  let left = rect.left;
  let top = rect.bottom + 6;
  if (left + width > window.innerWidth - 8) left = window.innerWidth - width - 8;
  if (left < 8) left = 8;
  if (top + height > window.innerHeight - 72) top = Math.max(8, rect.top - height - 6);
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function speakButton(word) {
  return `<button class="speak-ico" type="button" data-speak="${escapeHtml(word)}" aria-label="播放 ${escapeHtml(word)} 的读音">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a3.5 3.5 0 0 0-1.8-3.1v6.2A3.5 3.5 0 0 0 16.5 12zm0-7.5v2.1a5.5 5.5 0 0 1 0 10.8v2.1a7.5 7.5 0 0 0 0-15z"/>
    </svg>
  </button>`;
}

function senseRows(meaning, senses) {
  if (Array.isArray(senses) && senses.length) {
    return senses
      .map((row) => ({ t: String(row.t || "").trim(), c: Number(row.c) || 0 }))
      .filter((row) => row.t);
  }
  return String(meaning || "")
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({ t: line, c: 0 }));
}

function senseClass(count, max) {
  if (!max) return "sense";
  if (count >= max) return "sense sense-top";
  if (count >= max * 0.5) return "sense sense-mid";
  return "sense sense-low";
}

function meaningHtml(meaning, senses) {
  const rows = senseRows(meaning, senses);
  if (!rows.length) return `<p class="muted">词表里暂无这条中文释义</p>`;
  const max = Math.max(...rows.map((row) => row.c), 0);
  return `<div class="gloss-senses">${rows
    .map((row) => `<p class="${senseClass(row.c, max)}">${escapeHtml(row.t)}</p>`)
    .join("")}</div>`;
}

function showTokenTip(button) {
  const tip = document.getElementById("glossTip");
  const detail = document.getElementById("glossDetail");
  document.querySelectorAll(".token.active").forEach((node) => node.classList.remove("active"));
  button.classList.add("active");
  activeToken = button.dataset.token || "";
  const found = lookupToken(activeToken);
  const lemmaLine = found.lemma && found.lemma !== found.word.toLowerCase()
    ? `<p class="word-meta">原形：${escapeHtml(found.lemma)}</p>`
    : "";
  detail.innerHTML = `
    <div class="gloss-word">
      <strong>${escapeHtml(found.word)}</strong>
      ${speakButton(found.word)}
    </div>
    <p class="word-meta">${escapeHtml(found.ipa || "")}</p>
    ${lemmaLine}
    ${meaningHtml(found.meaning, found.senses)}
  `;
  tip.hidden = false;
  placeGlossTip(button);
}

function renderExample(item) {
  if (!item.example) return `<div class="word-example"><p class="muted">这张卡片暂无用法例句。</p></div>`;
  const english = item.example.split(/([A-Za-z]+(?:['’][A-Za-z]+)?)/).map((part) => {
    if (/^[A-Za-z]/.test(part)) {
      return `<button class="token" type="button" data-token="${escapeHtml(part)}">${escapeHtml(part)}</button>`;
    }
    return escapeHtml(part);
  }).join("");
  const chinese = item.exampleZh
    ? `<p class="example-zh">${escapeHtml(item.exampleZh)}</p>`
    : `<p class="example-zh muted">这句的汉语注释还在补。</p>`;
  const source = exampleSourceLabel(item.exampleSource);
  const sourceLine = source ? `<p class="example-source">${escapeHtml(source)}</p>` : "";
  const hint = item.examHint ? `<p class="example-source">${escapeHtml(item.examHint)}</p>` : "";
  return `<div class="word-example"><p class="example-en">${english} <button class="parse-btn" type="button" data-parse="${item.rank}">解析</button></p>${chinese}${sourceLine}${hint}</div>`;
}

function exampleSourceLabel(source) {
  if (!source) return "";
  if (typeof source === "string") return source;
  if (source.type === "真题") return `${source.year} 年考研${source.exam} · ${source.kind}`;
  if (source.type === "用法") return "用法例句";
  if (source.type === "外刊") return `${source.outlet}${source.date ? ` · ${source.date}` : ""}`;
  return "";
}

function closeParseModal() {
  const modal = document.getElementById("parseModal");
  const mask = document.getElementById("parseMask");
  if (modal) modal.hidden = true;
  if (mask) mask.hidden = true;
}

function openParseModal(rank) {
  const item = vocab?.words?.find((word) => word.rank === Number(rank));
  if (!item?.example || typeof analyzeExample !== "function") return;
  hideGlossTip();
  const result = analyzeExample(item.example, item.exampleZh || "", (word) => lookupToken(word));
  const phrases = result.phrases.length
    ? `<h2>句子中的短语</h2>
    <ul class="phrase-list">${result.phrases
        .map((phrase) => `<li><mark class="phrase">${escapeHtml(phrase.text)}</mark> ${escapeHtml(phrase.meaning)}</li>`)
        .join("")}</ul>`
    : "";
  document.getElementById("parseBody").innerHTML = `
    <p class="parse-sentence">${result.markedHtml}</p>
    ${result.chinese ? `<p>${escapeHtml(result.chinese)}</p>` : ""}
    <h2>主干</h2>
    <p>主语部分：${escapeHtml(result.trunk.subject)}</p>
    <p>谓语及后续：${escapeHtml(result.trunk.predicate || "这句较短，谓语需要结合全句看。")}</p>
    ${phrases}
    <h2>阅读层次</h2>
    ${result.layers.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
  `;
  document.getElementById("parseMask").hidden = false;
  document.getElementById("parseModal").hidden = false;
}

function speakWord(word) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = "en-GB";
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function firstHitText(first) {
  if (!first) return "这批真题文本里暂未统计到";
  const kind = KIND_LABEL[first.kind] || first.kind || "题目";
  const number = first.number ? ` · 第${first.number}题` : "";
  return `${first.year} ${first.exam} · ${kind}${number}`;
}

function renderWordDays() {
  const days = [];
  for (let day = 1; day <= vocab.days; day += 1) {
    const start = (day - 1) * vocab.perDay + 1;
    const end = Math.min(day * vocab.perDay, vocab.kept);
    days.push(`<a href="#/words?day=${day}">第${day}天<small>${start}-${end}</small></a>`);
  }
  app.innerHTML = `
    <section class="hero">
      <h1>考研单词</h1>
      <p>大纲 ${vocab.outline} 词，去掉小学词、初中简单词和功能词后剩 ${vocab.kept} 词。按 ${vocab.yearFrom}–${vocab.yearTo} 年考研真题出现次数从高到低排列，每天 50 词，共 ${vocab.days} 天。</p>
      <p class="muted">点单词后面的听力图标可以听发音。卡片下有用法例句和汉语注释。点例句里的单词，边上会直接显示释义。</p>
    </section>
    <section class="panel" style="padding:12px">
      <div class="day-grid">${days.join("")}</div>
    </section>
  `;
  setCrumb(`单词 · 剩余 ${vocab.kept} 词`);
  setTab("words");
}

function renderWordDay(day) {
  const current = Math.min(Math.max(day, 1), vocab.days);
  const words = vocab.words.filter((item) => item.day === current);
  const cards = words
    .map((item) => {
      const alt = item.alt ? `<div class="word-meta">其他拼写：${escapeHtml(item.alt)}</div>` : "";
      const example = renderExample(item);
      const rows = senseRows(item.meaning, item.senseItems);
      const max = Math.max(...rows.map((row) => row.c), 0);
      const senses = rows
        .map((row) => `<span class="${senseClass(row.c, max)}">${escapeHtml(row.t)}</span>`)
        .join("");
      return `<article class="word-card">
        <div class="word-head">
          <div>
            <div class="word-title">
              <button class="word-btn" type="button" data-speak="${escapeHtml(item.word)}">
                <strong>${escapeHtml(item.word)}</strong>
              </button>
              ${speakButton(item.word)}
            </div>
            <p class="word-ipa">${escapeHtml(item.ipa || "")}</p>
          </div>
          <div class="word-meta">第 ${item.rank} 位<br />真题 ${item.count} 次</div>
        </div>
        <div class="word-meaning">${senses}</div>
        ${alt}
        <div class="word-meta">出现在 ${item.papers} 套卷 · 最早见于 ${escapeHtml(firstHitText(item.first))}</div>
        ${example}
      </article>`;
    })
    .join("");
  const prev = current > 1 ? `<a class="ghost" href="#/words?day=${current - 1}">上一天</a>` : `<span class="empty">上一天</span>`;
  const next = current < vocab.days ? `<a href="#/words?day=${current + 1}">下一天</a>` : `<span class="empty">下一天</span>`;
  app.innerHTML = `
    <section class="hero">
      <h1>第 ${current} 天</h1>
      <p>本页 ${words.length} 词，按真题词频排列。还剩 ${Math.max(vocab.kept - (current - 1) * vocab.perDay, 0)} 词。<a href="#/words">返回天数</a></p>
    </section>
    ${cards}
    <nav class="pager">${prev}${next}</nav>
  `;
  setCrumb(`单词 · 第 ${current} 天`);
  setTab("words");
  window.scrollTo(0, 0);
}

function renderDrawer() {
  drawerNav.innerHTML = catalog.subjects
    .map((subject) => {
      const inner = [];
      for (const doc of subject.docs) {
        inner.push(`<a href="${docHref(doc.path)}">${escapeHtml(doc.title)}</a>`);
      }
      for (const group of subject.groups) {
        if (group.type === "chapter") {
          inner.push(`<details><summary>${escapeHtml(group.title)}</summary>${group.docs
            .map((doc) => `<a href="${docHref(doc.path)}">${escapeHtml(doc.title)}</a>`)
            .join("")}</details>`);
        } else {
          const chapters = (group.chapters || [])
            .map(
              (chapter) =>
                `<details><summary>${escapeHtml(chapter.title)}</summary>${chapter.docs
                  .map((doc) => `<a href="${docHref(doc.path)}">${escapeHtml(doc.title)}</a>`)
                  .join("")}</details>`
            )
            .join("");
          const docs = (group.docs || [])
            .map((doc) => `<a href="${docHref(doc.path)}">${escapeHtml(doc.title)}</a>`)
            .join("");
          inner.push(`<details><summary>${escapeHtml(group.title)}</summary>${docs}${chapters}</details>`);
        }
      }
      return `<details open><summary>${escapeHtml(subject.title)}</summary>${inner.join("")}</details>`;
    })
    .join("");
}

async function route() {
  await loadCatalog();
  const hash = location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart] = hash.split("?");
  const params = new URLSearchParams(queryPart || "");
  openDrawer(false);
  hideGlossTip();
  closeParseModal();
  if (pathPart === "/" || pathPart === "") renderHome();
  else if (pathPart === "/toc") renderToc();
  else if (pathPart.startsWith("/subject/")) renderSubject(decodeURIComponent(pathPart.slice(9)));
  else if (pathPart === "/read") await renderReader(params.get("path") || "");
  else if (pathPart === "/search") renderSearch(params.get("q") || "");
  else if (pathPart === "/progress") renderProgress();
  else if (pathPart === "/words") {
    try {
      await loadVocab();
      await loadGloss();
      const day = Number(params.get("day") || "0");
      if (day > 0) renderWordDay(day);
      else renderWordDays();
    } catch (error) {
      app.innerHTML = `<section class="panel"><p style="padding:16px">单词表还没准备好。</p></section>`;
      setTab("words");
    }
  }
  else renderHome();
}

app.addEventListener("click", (event) => {
  const parseBtn = event.target.closest("[data-parse]");
  if (parseBtn) {
    openParseModal(parseBtn.dataset.parse || "");
    return;
  }
  const token = event.target.closest("[data-token]");
  if (token) {
    showTokenTip(token);
    return;
  }
  const button = event.target.closest("[data-speak]");
  if (!button) return;
  speakWord(button.dataset.speak || "");
});

document.getElementById("glossTip").addEventListener("click", (event) => {
  event.stopPropagation();
  const button = event.target.closest("[data-speak]");
  if (!button) return;
  speakWord(button.dataset.speak || "");
});

document.addEventListener("click", (event) => {
  if (event.target.closest("#glossTip") || event.target.closest("[data-token]")) return;
  hideGlossTip();
});

window.addEventListener("scroll", () => {
  const tip = document.getElementById("glossTip");
  if (!tip || tip.hidden) return;
  const anchor = document.querySelector(".token.active");
  if (anchor) placeGlossTip(anchor);
  else hideGlossTip();
}, true);

document.getElementById("parseClose").addEventListener("click", closeParseModal);
document.getElementById("parseMask").addEventListener("click", closeParseModal);
document.getElementById("menuBtn").addEventListener("click", () => openDrawer(true));
document.getElementById("closeDrawer").addEventListener("click", () => openDrawer(false));
document.getElementById("mask").addEventListener("click", () => openDrawer(false));
document.getElementById("searchBtn").addEventListener("click", () => {
  location.hash = "#/search";
});
drawerNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) openDrawer(false);
});
window.addEventListener("hashchange", route);
route();
