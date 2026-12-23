(function () {
  var takip = document.getElementById("takip"), ettim = document.getElementById("ettim");
  var not = document.getElementById("not"), liste = document.getElementById("liste");
  takip.href = INSTAGRAM;
  document.getElementById("oyna").href = OYUN;
  document.getElementById("konuac").href = KONU;

  var dugme = document.getElementById("dil"), ing = false;
  function y(tr, en) { return ing ? en : tr; }
  document.querySelectorAll("[data-en]").forEach(function (e) { e.dataset.tr = e.textContent; });
  function dilYaz() {
    document.documentElement.lang = y("tr", "en");
    document.title = y("AYYILDIZ2 Files indir", "Download AYYILDIZ2 Files");
    document.querySelector("video").setAttribute("aria-label", y("AYYILDIZ2 tanıtım videosu", "AYYILDIZ2 trailer"));
    dugme.textContent = y("English", "Türkçe"); dugme.lang = y("en", "tr");
    document.querySelectorAll("[data-en]").forEach(function (e) { e.textContent = y(e.dataset.tr, e.dataset.en); });
    notYaz(); ciz(ettim.checked);
  }
  function notYaz() {
    not.textContent = ettim.checked ? y("Teşekkürler, bağlantılar aşağıda açıldı.", "Thank you, the links are open below.")
      : ettim.disabled ? y("İndirme bağlantıları takipten sonra açılır.", "The download links open after you follow.")
      : y("Takip ettikten sonra bu sayfaya dönüp kutuyu işaretleyin.", "After you follow, come back to this page and tick the box.");
  }

  function ciz(acik) {
    liste.textContent = "";
    DOSYALAR.forEach(function (d) {
      var li = document.createElement("li"), yazi = document.createElement("div");
      var ad = document.createElement("strong"), alt = document.createElement("small"), sag;
      ad.textContent = y(d.ad, d.adEn || d.ad);
      alt.textContent = y(d.aciklama, d.en) + (d.boyut ? " (" + d.boyut + ")" : "");
      yazi.append(ad, alt);
      if (acik && /^https:\/\//.test(d.adres)) {
        sag = document.createElement("a");
        sag.href = d.adres; sag.rel = "noopener noreferrer"; sag.textContent = y("İndir", "Download");
        sag.setAttribute("aria-label", y(d.ad + " indir", "Download " + (d.adEn || d.ad)));
      } else {
        sag = document.createElement("em");
        sag.textContent = acik ? y("yakında", "soon") : y("kilitli", "locked");
      }
      li.append(yazi, sag);
      liste.appendChild(li);
    });
  }

  takip.addEventListener("click", function () {
    ettim.disabled = false;
    notYaz();
  });
  ettim.addEventListener("change", function () {
    ciz(ettim.checked);
    document.getElementById("konu").hidden = !(ettim.checked && /^https:\/\//.test(KONU));
    notYaz();
  });
  ettim.checked = false;
  dugme.addEventListener("click", function () { ing = !ing; dilYaz(); });
  ing = !/^(tr|az)/i.test(navigator.language || "tr");
  dilYaz();
})();
