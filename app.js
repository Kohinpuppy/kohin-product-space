const library = document.querySelector("#library");
const detail = document.querySelector("#detail");
const search = document.querySelector("#search");
const cards = document.querySelector("#cards");
const editor = document.querySelector("#editor");
const form = document.querySelector("#editor-form");
const storageKey = "portfolio-projects-v1";
let personal = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(saved)) personal = saved;
} catch {
  // The published projects are available even when browser storage is disabled.
}

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function projects() {
  return [...personal, ...window.portfolioProjects];
}

function renderLibrary() {
  const query = search.value.trim().toLowerCase();
  const matches = projects().filter(project =>
    [project.title, project.summary, project.tag].join(" ").toLowerCase().includes(query)
  );
  cards.replaceChildren(...matches.map(project => {
    const card = element("a", "", "card");
    card.href = "#/project/" + encodeURIComponent(project.id);
    card.append(element("span", project.tag || "项目", "tag"), element("h3", project.title),
      element("p", project.summary), element("span", "查看项目", "card-action"));
    return card;
  }));
  document.querySelector("#count").textContent = matches.length;
  document.querySelector("#empty").hidden = matches.length > 0;
}

function appendMarkdown(container, markdown) {
  let list;
  for (const line of markdown.split(/\r?\n/)) {
    const heading = /^(#{1,4})\s+(.+)$/.exec(line);
    const item = /^[-*]\s+(.+)$/.exec(line);
    if (item) {
      if (!list) {
        list = element("ul");
        container.append(list);
      }
      list.append(element("li", item[1]));
      continue;
    }
    list = null;
    if (heading) container.append(element("h" + Math.max(2, heading[1].length), heading[2]));
    else if (line.trim()) container.append(element("p", line));
  }
}

function renderUpdates(body, updates, intro) {
  body.classList.add("updates-body");
  body.append(element("h2", "更新记录"));
  body.append(element("p", intro || "按日期查看需求变更。最新 PRD 和双端原型可从上方标签打开。", "muted"));
  const entries = element("ol", "", "release-list");
  for (const update of updates) {
    const entry = element("li", "", "release-entry");
    const meta = element("div", "", "release-meta");
    const date = element("time", update.date);
    date.dateTime = update.date;
    meta.append(date, element("span", update.scope, "tag"));
    entry.append(meta, element("h3", update.title));
    if (update.sections?.length) {
      entry.append(element("p", update.summary, "release-summary"));
      const disclosure = element("details", "", "release-disclosure");
      const toggle = element("summary");
      toggle.append(element("span", "展开完整更新", "release-expand"),
        element("span", "收起完整更新", "release-collapse"));
      disclosure.append(toggle);
      const content = element("div", "", "release-details");
      for (const section of update.sections) {
        const block = element("section");
        block.append(element("h4", section.heading));
        for (const paragraph of section.paragraphs || []) {
          block.append(element("p", paragraph));
        }
        if (section.items?.length) {
          const items = element("ul");
          items.append(...section.items.map(item => element("li", item)));
          block.append(items);
        }
        content.append(block);
      }
      if (update.checks) content.append(element("p", update.checks, "release-checks"));
      disclosure.append(content);
      entry.append(disclosure);
    } else {
      const changes = element("ul");
      changes.append(...update.changes.map(change => element("li", change)));
      entry.append(changes);
      if (update.checks) entry.append(element("p", update.checks, "release-checks"));
    }
    entries.append(entry);
  }
  body.append(entries);
}

function renderDetail(project) {
  const back = element("a", "返回项目库", "back");
  back.href = "#/";
  const header = element("header", "", "detail-head");
  header.append(element("span", project.tag || "项目", "tag"), element("h1", project.title),
    element("p", project.summary, "muted"));
  if (personal.includes(project)) {
    const edit = element("button", "编辑项目", "outline");
    edit.onclick = () => openEditor(project);
    header.append(edit);
  }
  const panel = element("div", "", "panel");
  const tabs = element("div", "", "tabs");
  tabs.setAttribute("aria-label", "项目内容");
  const materials = project.materials || [
    { label: "产品需求文档", kind: "document" },
    { label: "交互原型", url: project.prototype, kind: "prototype" }
  ];
  const buttons = materials.map(material => element("button", material.label));
  const body = element("div", "", "panel-body");
  tabs.append(...buttons);
  panel.append(tabs, body);
  detail.replaceChildren(back, header, panel);

  let activeIndex;
  function select(index) {
    if (activeIndex === index) return;
    activeIndex = index;
    const material = materials[index];
    const isDocument = material.kind === "document";
    buttons.forEach((button, position) => {
      button.setAttribute("aria-pressed", String(position === index));
    });
    body.replaceChildren();
    body.classList.remove("updates-body");
    if (material.kind === "updates") {
      renderUpdates(body, project.updates, project.updatesIntro);
      return;
    }
    if (!material.url || !/^(https:\/\/|\.\/)/i.test(material.url)) {
      if (isDocument && project.prd) appendMarkdown(body, project.prd);
      else body.append(element("p", isDocument ? "尚未添加需求文档。" : "尚未添加原型。", "muted"));
      return;
    }
    const actions = element("div", "", "material-actions");
    if (!isDocument) actions.append(element("span", "原型演示", "muted"));
    const link = element("a", isDocument ? "在新标签页阅读" : "在新标签页打开原型");
    link.href = material.previewUrl || material.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    actions.append(link);
    if (material.kind === "owned-prototype" && material.downloadFilename) {
      const download = element("a", "下载原型 HTML", "outline");
      download.href = material.url;
      download.download = material.downloadFilename;
      actions.append(download);
    }
    if (material.source) {
      const download = element("a", "下载 Markdown");
      download.href = material.source;
      download.download = material.sourceFilename || "内容中台-技术预研PRD.md";
      actions.append(download);
    }
    const frame = element("iframe", "", "prototype");
    frame.title = project.title + " · " + material.label;
    const hasDirectory = isDocument && material.directory === true
      && new URL(material.url, location.href).origin === location.origin;
    if (isDocument) frame.setAttribute("sandbox", hasDirectory ? "allow-scripts" : "");
    else if (material.kind !== "owned-prototype") frame.setAttribute("sandbox", "allow-scripts");
    if (hasDirectory) {
      const directory = element("button", "目录", "outline");
      directory.type = "button";
      directory.disabled = true;
      directory.onclick = () => frame.contentWindow?.postMessage("kohin-prd-open-directory", "*");
      frame.addEventListener("load", () => { directory.disabled = false; }, { once: true });
      actions.prepend(directory);
    }
    frame.src = material.previewUrl || material.url;
    body.append(actions, frame);
  }
  buttons.forEach((button, index) => {
    button.onclick = () => select(index);
  });
  select(0);
}

function route() {
  let slug;
  try {
    slug = decodeURIComponent(location.hash.split("/project/")[1] || "");
  } catch {
    slug = "";
  }
  const project = projects().find(item => item.id === slug);
  library.hidden = Boolean(project);
  detail.hidden = !project;
  document.title = project ? project.title + " · Kohin" : "Kohin · 产品空间";
  if (project) renderDetail(project);
  else renderLibrary();
  window.scrollTo(0, 0);
}

let editing;
function openEditor(project) {
  editing = project;
  form.reset();
  document.querySelector("#editor-title").textContent = project ? "编辑项目" : "添加项目";
  document.querySelector("#form-error").hidden = true;
  if (project) {
    for (const field of ["title", "summary", "tag", "prd", "prototype"]) {
      form.elements[field].value = project[field] || "";
    }
  }
  editor.showModal();
}

document.querySelector("#add").onclick = () => openEditor();
document.querySelector("#close").onclick = () => editor.close();
form.onsubmit = event => {
  event.preventDefault();
  const fields = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
  const error = document.querySelector("#form-error");
  if (!fields.title || !fields.summary || (fields.prototype && !/^https:\/\//i.test(fields.prototype))) {
    error.textContent = "请填写名称和简介，原型链接请使用 HTTPS。";
    error.hidden = false;
    return;
  }
  const project = { ...fields, id: editing?.id || "personal-" + crypto.randomUUID() };
  const next = editing ? personal.map(item => item === editing ? project : item) : [project, ...personal];
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    error.textContent = "浏览器无法保存项目，请检查存储设置后重试。";
    error.hidden = false;
    return;
  }
  personal = next;
  editor.close();
  const destination = "#/project/" + project.id;
  if (location.hash === destination) route();
  else location.hash = destination;
};
search.addEventListener("input", renderLibrary);
window.addEventListener("hashchange", route);
route();
