async function fetchAsset(url) {
  const response = await fetch(url, { cache: "no-cache" });
  if (!response.ok) throw new Error("Arquivo indisponível");
  return response;
}

async function embeddedAsset(url) {
  const blob = await (await fetchAsset(url)).blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function createOfflineCopy() {
  // Use the original markup so the download never includes a student's answers.
  const html = await (await fetchAsset("index.html")).text();
  const copy = new DOMParser().parseFromString(html, "text/html");
  copy.querySelector('script[src^="downloads.js"]').remove();
  const files = new Map();
  const elements = copy.querySelectorAll('link[rel="stylesheet"], script[src], img[src]');
  await Promise.all(Array.from(elements, async (element) => {
    const attribute = element.tagName === "LINK" ? "href" : "src";
    const path = element.getAttribute(attribute);
    if (!files.has(path)) files.set(path, embeddedAsset(path));
    element.setAttribute(attribute, await files.get(path));
  }));
  copy.querySelector("#offline-download").textContent = "Obter a versão mais recente";
  return new Blob(["<!doctype html>\n", copy.documentElement.outerHTML], {
    type: "text/html;charset=utf-8"
  });
}

if (location.protocol === "https:" || location.protocol === "http:") {
  const link = document.getElementById("offline-download");
  const status = document.getElementById("download-status");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "primary";
  button.textContent = "Baixar app offline";
  link.replaceWith(button);
  button.addEventListener("click", async () => {
    button.disabled = true;
    status.textContent = "Preparando as questões e imagens…";
    try {
      const file = await createOfflineCopy();
      const url = URL.createObjectURL(file);
      const download = document.createElement("a");
      download.href = url;
      download.download = "orbita-offline.html";
      document.body.append(download);
      download.click();
      download.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = "Abra orbita-offline.html na pasta de downloads do navegador.";
    } catch {
      status.textContent = "Falha ao preparar o arquivo. Confira a conexão e tente novamente.";
    } finally {
      button.disabled = false;
    }
  });
}
