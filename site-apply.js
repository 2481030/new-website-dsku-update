/* Membaca data dari Google Apps Script / site-data.json dan menerapkannya ke index.html. */
(async () => {
  if (window.__dskuSiteApplied) return;
  window.__dskuSiteApplied = true;

  const API_URL =
    "https://script.google.com/macros/s/AKfycbxZ3u7ScH2MMP1r9h8yw18zlqm4rW0GQRNARzxQu0fwEZDfEV46PaB1IZq-3ocJglyA/exec";

  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  const safeHref = (url) => {
    const u = String(url ?? "").trim();
    if (!u) return "";
    if (/^(https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(u)) return u;
    return "";
  };

  const safeImgSrc = (url) => {
    const u = String(url ?? "").trim();
    if (!u) return "";
    if (/^(https?:\/\/|\/|\.\/|\.\.\/|images\/)/i.test(u)) return u;
    return "";
  };

  let d = null;
  try {
    const r = await fetch(API_URL + "?t=" + Date.now(), { cache: "no-store" });
    if (r.ok) {
      const json = await r.json();
      if (json && typeof json === "object" && Object.keys(json).length && !json.error) {
        d = json;
      }
    }
  } catch {}

  if (!d) {
    try {
      const r = await fetch("site-data.json?t=" + Date.now(), { cache: "no-store" });
      if (r.ok) d = await r.json();
    } catch {}
  }

  try {
    const exp = Number(sessionStorage.getItem("dsku-admin") || 0);
    if (exp > Date.now()) {
      const l = JSON.parse(localStorage.getItem("dsku-site") || "null");
      if (l && typeof l === "object") d = { ...d, ...l };
    }
  } catch {}

  if (!d || typeof d !== "object") return;

  /* 1. Statistik */
  if (d.stats && typeof d.stats === "object") {
    const keys = ["clubs", "members", "mg", "bakor"];
    document.querySelectorAll(".stat-num").forEach((el, i) => {
      const key = keys[i];
      if (key && d.stats[key] != null && d.stats[key] !== "") {
        const val = Number(d.stats[key]);
        if (!Number.isNaN(val)) {
          el.dataset.count = String(val);
          el.textContent = val.toLocaleString("id-ID");
        }
      }
    });
  }

  /* 2. Countdown batas pendaftaran */
  if (d.deadline) {
    const target = new Date(d.deadline).getTime();
    if (!Number.isNaN(target)) {
      if (window.__dskuCountdownTimer) clearInterval(window.__dskuCountdownTimer);
      const pad = (n) => String(n).padStart(2, "0");
      const tick = () => {
        const diff = Math.max(target - Date.now(), 0);
        const units = [
          ["days", 86400000, 1e9],
          ["hours", 3600000, 24],
          ["minutes", 60000, 60],
          ["seconds", 1000, 60],
        ];
        units.forEach(([id, unit, mod]) => {
          const el = document.getElementById(id);
          if (el) el.innerText = pad(Math.floor(diff / unit) % mod);
        });
      };
      tick();
      window.__dskuCountdownTimer = setInterval(tick, 1000);
    }
  }

  /* 3. FAQ */
  if (Array.isArray(d.faq) && d.faq.length) {
    const c = $("#tanya-jawab .space-y-4");
    const validFaq = d.faq.filter((f) => f && (f.q || f.a));
    if (c && validFaq.length) {
      c.innerHTML = validFaq
        .map(
          (f) =>
            `<div class="faq-item"><button class="faq-btn" type="button"><span class="text-gray-800">${esc(
              f.q
            )}</span><div class="faq-icon"><svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg></div></button><div class="faq-panel">${esc(
              f.a
            )}</div></div>`
        )
        .join("");
      c.querySelectorAll(".faq-btn").forEach((b) => {
        b.onclick = () => {
          if (typeof window.toggleFaq === "function") {
            window.toggleFaq(b);
          } else {
            const panel = b.nextElementSibling;
            if (panel) panel.classList.toggle("open");
          }
        };
      });
    }
  }

  /* 4. Berita tambahan */
  if (Array.isArray(d.news) && d.news.length) {
    const grid = $(".news-card")?.parentElement;
    const validNews = d.news.filter((n) => n && String(n.title || "").trim());
    if (grid && validNews.length) {
      grid.querySelectorAll('[data-admin-news="1"]').forEach((el) => el.remove());
      validNews.forEach((n) => {
        const art = document.createElement("article");
        art.className = "news-card";
        art.setAttribute("data-admin-news", "1");
        const imgSrc = safeImgSrc(n.img);
        const imgHtml = imgSrc
          ? `<img src="${esc(imgSrc)}" alt="${esc(n.title)}" loading="lazy" class="cursor-pointer">`
          : `<div class="w-full h-48 bg-stone-200 flex items-center justify-center text-stone-500 text-xs font-semibold">Tanpa Foto</div>`;

        art.innerHTML = `<div class="img-wrap">${imgHtml}<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div><span class="absolute top-4 left-4 text-[10px] font-black tracking-widest uppercase text-white px-3 py-1.5 rounded-lg" style="background:var(--red)">${esc(
          n.cat || "DSKU"
        )}</span></div><div class="p-6"><h3 class="text-base font-bold text-gray-900 leading-snug">${esc(
          n.title
        )}</h3></div>`;

        const imgEl = art.querySelector("img");
        if (imgEl) {
          imgEl.onclick = (e) => window.openLightbox?.(e.target.src, n.title);
        }
        grid.appendChild(art);
      });
    }
  }

  /* 5. Video Hero */
  if (d.heroVideo) {
    const vid = String(d.heroVideo).trim();
    const frame = $("#hero-yt");
    if (frame && /^[\w-]{6,20}$/.test(vid)) {
      const baseSrc = frame.getAttribute("src") || "";
      if (baseSrc.includes("embed/")) {
        frame.src = baseSrc
          .replace(/embed\/[\w-]+/, "embed/" + vid)
          .replace(/playlist=[\w-]+/, "playlist=" + vid);
      }
    }
  }

  /* 6. Bar Pengumuman */
  $("#dsku-announce-bar")?.remove();
  if (d.announce && d.announce.on && String(d.announce.text || "").trim()) {
    const bar = document.createElement("div");
    bar.id = "dsku-announce-bar";
    bar.setAttribute("role", "status");
    bar.style.cssText =
      "position:fixed;left:0;right:0;bottom:0;z-index:55;background:linear-gradient(135deg,#f0c24b,#b8860b);color:#17120a;padding:10px 56px 10px 16px;font:700 13px Outfit,sans-serif;text-align:center;box-shadow:0 -4px 16px rgba(0,0,0,.18)";

    const href = safeHref(d.announce.link);
    const contentHtml = href
      ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline">${esc(
          d.announce.text
        )}</a>`
      : esc(d.announce.text);

    bar.innerHTML =
      contentHtml +
      '<button type="button" aria-label="Tutup pengumuman" style="position:absolute;right:12px;top:4px;font-size:22px;line-height:1;background:none;border:0;color:inherit;cursor:pointer">&times;</button>';
    bar.querySelector("button").onclick = () => bar.remove();
    document.body.appendChild(bar);
  }
})();