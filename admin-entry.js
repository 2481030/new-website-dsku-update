/* Menambahkan tombol "Admin" (desktop + menu HP) ke navbar index.html tanpa mengubah isi file lain.
   Juga memuat site-apply.js jika ada, serta memastikan sinkronisasi data admin tetap berjalan. */
(function () {
  "use strict";
  var ADMIN_URL = "admin.html";
  var css = document.createElement("style");
  css.textContent =
    "#navbar .admin-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 18px;border-radius:999px;background:transparent;color:#fff!important;font-size:13px;font-weight:800;letter-spacing:.04em;border:1.5px solid rgba(255,255,255,.7);white-space:nowrap;transition:transform .2s,background .2s}" +
    "#navbar .admin-btn:hover{background:rgba(255,255,255,.18);transform:translateY(-1px)}" +
    "#navbar .admin-btn svg{width:16px;height:16px;flex:none}" +
    "#navbar .m-admin{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px;padding:13px 16px;border-radius:12px;border:1.5px solid rgba(255,255,255,.7);color:#fff!important;font-weight:800}" +
    "html[data-theme='dark'] #navbar .admin-btn,html[data-theme='dark'] #navbar .m-admin{color:#f0c24b!important;border-color:rgba(232,183,58,.6)}" +
    "html[data-theme='dark'] #navbar .admin-btn:hover{background:rgba(232,183,58,.14)}";
  document.head.appendChild(css);

  var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>';

  var loginLi = document.querySelector('#navbar ul a.login-btn');
  loginLi = loginLi && loginLi.closest("li");
  if (loginLi && !document.querySelector("#navbar .admin-btn")) {
    var li = document.createElement("li");
    li.className = "ml-2";
    li.innerHTML = '<a href="' + ADMIN_URL + '" class="admin-btn">' + icon + "Admin</a>";
    loginLi.parentNode.insertBefore(li, loginLi.nextSibling);
  }
  var mLogin = document.querySelector("#mobile-menu a.m-login");
  mLogin = mLogin && mLogin.closest("li");
  if (mLogin && !document.querySelector("#mobile-menu .m-admin")) {
    var m = document.createElement("li");
    m.innerHTML = '<a href="' + ADMIN_URL + '" class="m-admin">' + icon + "Admin</a>";
    mLogin.parentNode.insertBefore(m, mLogin.nextSibling);
  }

  /* Terapkan data dari dashboard admin (opsional: aktif jika site-apply.js ada) */
  if (document.body) {
    var s = document.createElement("script");
    s.src = "site-apply.js";
    s.onerror = function () { s.remove(); };
    document.body.appendChild(s);
  }
})();