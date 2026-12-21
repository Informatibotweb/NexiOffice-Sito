// Se un pacchetto segnato "In arrivo" viene pubblicato nella release,
// il pulsante si aggiorna da solo al link diretto del file.
(function () {
  var cards = document.querySelectorAll(".dl-card[data-app][data-asset]");
  if (!cards.length || !window.fetch) return;
  var apps = {};
  cards.forEach(function (c) { apps[c.dataset.app] = true; });
  Object.keys(apps).forEach(function (app) {
    fetch("https://api.github.com/repos/Informatibotweb/" + app + "/releases/latest")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rel) {
        if (!rel || !rel.assets) return;
        var byName = {};
        rel.assets.forEach(function (a) { byName[a.name] = a.browser_download_url; });
        document.querySelectorAll('.dl-card[data-app="' + app + '"]').forEach(function (c) {
          var url = byName[c.dataset.asset];
          if (url && c.getAttribute("href") !== url) {
            c.href = url;
            c.classList.add("ready");
            var badge = c.querySelector(".dl-top em");
            if (badge) badge.textContent = rel.tag_name || "v1.0.0";
            var sub = c.querySelector(".dl-sub");
            if (sub) sub.textContent = sub.textContent.replace(" · pagina release", "");
          }
        });
      })
      .catch(function () { /* offline o limite API: restano i link statici */ });
  });
})();
