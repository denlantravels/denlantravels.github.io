// Edit the links below. Socials: ["Name", "https://..."]
const SOCIALS = [["TikTok", "#"], ["Instagram", "#"], ["YouTube", "#"]];
const PAGES = [["About", "about.html"], ["Stats", "stats.html"], ["Photobook", "photobook.html"], ["Contact", "contact.html"]];
const here = location.pathname.split("/").pop() || "index.html";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="site.css"><link href="https://fonts.googleapis.com/css2?family=Young+Serif&display=swap" rel="stylesheet">');
document.body.insertAdjacentHTML("afterbegin", `<div id="banner" role="banner"><a class="brand" href="index.html">Denlan’s World Travels</a><div class="links"><nav aria-label="Main">${PAGES.map(([n, h]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav><div class="soc">${SOCIALS.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</div></div><button id="menu" aria-label="Menu" aria-expanded="false">☰</button></div>`);
document.getElementById("menu").onclick = e => e.currentTarget.setAttribute("aria-expanded", document.getElementById("banner").classList.toggle("open"));
