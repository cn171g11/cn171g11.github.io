/* 语言切换：?lang=en 优先，其次记住上次选择，默认中文 */
(function () {
  function apply(lang) {
    lang = lang === "en" ? "en" : "zh";
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "zh-CN");
    var zh = document.getElementById("btn-zh");
    var en = document.getElementById("btn-en");
    if (zh && en) {
      zh.classList.toggle("on", lang === "zh");
      en.classList.toggle("on", lang === "en");
    }
  }

  window.setLang = function (lang) {
    apply(lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
    var url = new URL(window.location.href);
    url.searchParams.delete("lang");
    window.history.replaceState({}, "", url.toString());
  };

  var initial = "zh";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "zh") initial = q;
    else {
      var saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "zh") initial = saved;
    }
  } catch (e) {}
  apply(initial);
})();
