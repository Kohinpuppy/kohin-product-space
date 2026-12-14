const editions = new Map([
  ["pc", { label: "PC", archive: "pc.html.gz", original: "pc.html" }],
  ["app", { label: "APP", archive: "app.html.gz", original: "app.html" }]
]);
const edition = editions.get(new URLSearchParams(location.search).get("edition"));
const frame = document.querySelector("#preview");
const status = document.querySelector("#status");
const original = document.querySelector("#original");

async function showPreview() {
  if (!edition) {
    status.firstChild.textContent = "没有找到对应的原型。";
    return;
  }
  const label = "内容中台 · " + edition.label + " 端原型";
  document.title = label;
  frame.title = label;
  original.href = "./content-platform/" + edition.original;
  try {
    const response = await fetch("./prototype-data/" + edition.archive);
    if (!response.ok || !response.body) throw new Error("无法读取原型");
    const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
    frame.srcdoc = await new Response(stream).text();
    frame.hidden = false;
    status.hidden = true;
  } catch {
    status.firstChild.textContent = "预览暂时未加载成功。";
    original.hidden = false;
  }
}

showPreview();
