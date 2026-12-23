(async () => {
  const chunks = [
    "index-part-01.txt", "index-part-02.txt", "index-part-03.txt",
    "index-part-04.txt", "index-part-05.txt", "index-part-06.txt",
    "index-part-07.txt",
  ];
  try {
    const pieces = await Promise.all(chunks.map(async (name) => {
      const response = await fetch(new URL(name, location.href), { cache: "no-cache" });
      if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`);
      return response.text();
    }));
    const html = pieces.join("");
    if (!html.startsWith("<!DOCTYPE html>") || !html.includes('type="module" src="app.js"')) {
      throw new Error("The editor files failed the integrity check.");
    }
    // The original HTML (including its own CSP meta policy and module imports) is restored as-is.
    document.open("text/html", "replace");
    document.write(html);
    document.close();
  } catch (error) {
    console.error("Could not load Bruxa editor", error);
    const main = document.querySelector("main");
    if (main) {
      main.innerHTML = "";
      const heading = document.createElement("strong");
      heading.textContent = "Não foi possível abrir o editor";
      const message = document.createElement("p");
      message.textContent = "Confira a conexão e atualize a página para tentar novamente.";
      main.append(heading, message);
    }
  }
})();
