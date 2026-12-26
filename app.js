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
    .replace(/>/g, "&gt;");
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
  if (pathPart === "/" || pathPart === "") renderHome();
  else if (pathPart === "/toc") renderToc();
  else if (pathPart.startsWith("/subject/")) renderSubject(decodeURIComponent(pathPart.slice(9)));
  else if (pathPart === "/read") await renderReader(params.get("path") || "");
  else if (pathPart === "/search") renderSearch(params.get("q") || "");
  else if (pathPart === "/progress") renderProgress();
  else renderHome();
}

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
