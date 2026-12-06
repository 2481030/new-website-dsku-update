/* Opsional: membaca site-data.json dan menerapkannya ke index.html. Muat di akhir <body>, setelah semua script. */
(async()=>{
const $=s=>document.querySelector(s),esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let d;try{const r=await fetch("site-data.json?t="+Date.now(),{cache:"no-store"});if(r.ok)d=await r.json()}catch{}
try{if(sessionStorage.getItem("dsku-admin")){const l=JSON.parse(localStorage.getItem("dsku-site"));if(l)d=l}}catch{}
if(!d)return;
if(d.stats){const k=["clubs","members","mg","bakor"];document.querySelectorAll(".stat-num").forEach((e,i)=>{if(d.stats[k[i]]!=null)e.dataset.count=d.stats[k[i]]})}
if(d.deadline){const t=new Date(d.deadline).getTime(),p=n=>String(n).padStart(2,"0");
 const tick=()=>{const x=Math.max(t-Date.now(),0);[["days",864e5,1e9],["hours",36e5,24],["minutes",6e4,60],["seconds",1e3,60]].forEach(([id,u,m])=>{const e=document.getElementById(id);if(e)e.innerText=p(Math.floor(x/u)%m)})};
 setTimeout(()=>setInterval(tick,1000),50);tick()}
if(d.faq?.length){const c=$("#tanya-jawab .space-y-4");if(c&&window.toggleFaq){c.innerHTML=d.faq.map(f=>`<div class="faq-item"><button class="faq-btn" type="button"><span class="text-gray-800">${esc(f.q)}</span><div class="faq-icon"><svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M12 4v16m8-8H4"></path></svg></div></button><div class="faq-panel">${esc(f.a)}</div></div>`).join("");c.querySelectorAll(".faq-btn").forEach(b=>b.onclick=()=>toggleFaq(b))}}
if(d.news?.length){const g=$(".news-card")?.parentElement;d.news.filter(n=>n.title).forEach(n=>{if(!g)return;const a=document.createElement("article");a.className="news-card";
 a.innerHTML=`<div class="img-wrap"><img src="${esc(n.img)}" alt="${esc(n.title)}" loading="lazy" class="cursor-pointer"><div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div><span class="absolute top-4 left-4 text-[10px] font-black tracking-widest uppercase text-white px-3 py-1.5 rounded-lg" style="background:var(--red)">${esc(n.cat||"DSKU")}</span></div><div class="p-6"><h3 class="text-base font-bold text-gray-900 leading-snug">${esc(n.title)}</h3></div>`;
 a.querySelector("img").onclick=e=>window.openLightbox?.(e.target.src,n.title);g.appendChild(a)})}
if(d.heroVideo){const f=$("#hero-yt");if(f&&/^[\w-]{6,20}$/.test(d.heroVideo))f.src=f.src.replace(/embed\/[\w-]+/,"embed/"+d.heroVideo).replace(/playlist=[\w-]+/,"playlist="+d.heroVideo)}
if(d.announce?.on&&d.announce.text){const b=document.createElement("div");b.setAttribute("role","status");
 b.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:55;background:linear-gradient(135deg,#f0c24b,#b8860b);color:#17120a;padding:10px 56px 10px 16px;font:700 13px Outfit,sans-serif;text-align:center";
 b.innerHTML=(d.announce.link?`<a href="${esc(d.announce.link)}" style="color:inherit;text-decoration:underline">${esc(d.announce.text)}</a>`:esc(d.announce.text))+'<button type="button" aria-label="Tutup pengumuman" style="position:absolute;right:12px;top:4px;font-size:22px;background:none;border:0;color:inherit;cursor:pointer">&times;</button>';
 b.querySelector("button").onclick=()=>b.remove();document.body.appendChild(b)}
})();