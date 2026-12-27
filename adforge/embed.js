/* AdForge — mobile advertising network · v1 publisher embed — one line:
   <script src="https://jar5ar.github.io/adforge/embed.js" data-publisher="your-site"></script>
   v1 note: ads below are AdForge house ads while founding advertisers onboard.
   View/click counts are stored locally in the visitor's browser only (demo stats,
   not network reporting yet). No tracking cookies, no personal data collected. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var publisher = (script.getAttribute("data-publisher") || "publisher").slice(0, 60);
  var ADS = [
    { id: "next", brand: "NEXT", headline: "The next social network isn't built by billionaires. It's built by us.", cta: "Join NEXT free", url: "https://jar5ar.github.io/next/", emoji: "🌐" },
    { id: "orbitos", brand: "OrbitOS", headline: "Business OS for $29/month — vs GoHighLevel at $97/month.", cta: "See OrbitOS", url: "https://huggingface.co/spaces/Jarjar5ar/orbitos", emoji: "🛰️" },
    { id: "ghost", brand: "Ghost Mode", headline: "Video-call privacy: disguises and backgrounds, labelled digitally altered.", cta: "Try Ghost Mode", url: "https://jar5ar.github.io/ghost-mode/", emoji: "👻" },
    { id: "edgeflix", brand: "EdgeFlix", headline: "Free movies & shows, no commercials. Find where to watch anything.", cta: "Watch free", url: "https://jar5ar.github.io/streamflix/", emoji: "🎬" },
    { id: "edgeimage", brand: "EdgeImage", headline: "Free AI pictures from a sentence. No signup to start.", cta: "Make a picture", url: "https://jar5ar.github.io/image-studio/", emoji: "🖼️" }
  ];
  var KEY = "adforge_embed_v1";
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function bump(id, field) {
    try {
      var s = load(); s[id] = s[id] || { views: 0, clicks: 0 };
      s[id][field]++; localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {}
  }
  var box = document.createElement("div");
  box.setAttribute("style", "box-sizing:border-box;max-width:560px;margin:12px auto;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#121a36;border:1px solid #facc15;border-radius:16px;padding:14px;color:#eef2ff;text-align:left");
  var top = document.createElement("div");
  top.setAttribute("style", "display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#8b96c4;margin-bottom:8px");
  var label = document.createElement("span"); label.textContent = "Ad · AdForge";
  var join = document.createElement("a");
  join.href = "https://jar5ar.github.io/adforge/"; join.target = "_blank"; join.rel = "noopener";
  join.textContent = "Advertise here";
  join.setAttribute("style", "color:#facc15;text-decoration:none;font-weight:700");
  top.appendChild(label); top.appendChild(join);
  var link = document.createElement("a");
  link.target = "_blank"; link.rel = "noopener sponsored";
  link.setAttribute("style", "display:block;text-decoration:none;color:#eef2ff");
  var brand = document.createElement("div");
  brand.setAttribute("style", "font-size:20px;font-weight:800;margin:2px 0");
  var head = document.createElement("div");
  head.setAttribute("style", "font-size:15px;line-height:1.45;color:#c3cbec");
  var cta = document.createElement("div");
  cta.setAttribute("style", "display:inline-block;margin-top:10px;background:#facc15;color:#111;font-weight:800;padding:9px 16px;border-radius:10px;font-size:14px");
  link.appendChild(brand); link.appendChild(head); link.appendChild(cta);
  var foot = document.createElement("div");
  foot.setAttribute("style", "font-size:11px;color:#8b96c4;margin-top:10px");
  foot.textContent = "AdForge v1 house ad · publisher: " + publisher;
  box.appendChild(top); box.appendChild(link); box.appendChild(foot);
  script.parentNode.insertBefore(box, script.nextSibling);
  var i = Math.floor(Math.random() * ADS.length), current = null;
  function show() {
    current = ADS[i % ADS.length]; i++;
    brand.textContent = current.emoji + " " + current.brand;
    head.textContent = current.headline;
    cta.textContent = current.cta + " →";
    link.href = current.url;
    bump(current.id, "views");
  }
  link.addEventListener("click", function () { if (current) bump(current.id, "clicks"); });
  show();
  setInterval(show, 6000);
})();
