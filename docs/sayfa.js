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
    document.getElementById("baglar").setAttribute("aria-label", y("Bağlantılar", "Links"));
    document.getElementById("rehber").href = y(REHBER.tr, REHBER.en);
    notYaz(); ciz(ettim.checked);
  }
  function notYaz() {
    not.textContent = ettim.checked ? y("Teşekkürler, indirme düğmeleri açıldı.", "Thank you, the download buttons are open.")
      : ettim.disabled ? y("İndirme düğmeleri takipten sonra açılır.", "The download buttons open after you follow.")
      : y("Takip ettikten sonra kutuyu işaretleyin.", "After you follow, tick the box.");
  }

  function ikon(ad) {
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), u = document.createElementNS(ns, "use");
    s.setAttribute("aria-hidden", "true"); u.setAttribute("href", "#i-" + ad);
    s.appendChild(u);
    return s;
  }
  function bag(adres, etiket, icerik, sinif) {
    var a = document.createElement("a");
    a.href = adres; a.rel = "noopener noreferrer"; a.className = sinif;
    a.setAttribute("aria-label", etiket);
    icerik.forEach(function (x) { a.append(x); });
    return a;
  }
  function yazi(tur, metin) { var e = document.createElement(tur); e.textContent = metin; return e; }

  function ciz(acik) {
    liste.textContent = "";
    DOSYALAR.forEach(function (d) {
      var li = document.createElement("li"), orta = document.createElement("div"), sag = document.createElement("div");
      var ad = y(d.ad, d.adEn || d.ad), baslik = yazi("strong", ad);
      var parcalar = d.parcalar || [{ adres: d.adres, boyut: d.boyut }];
      baslik.appendChild(yazi("span", d.boyut));
      orta.append(baslik, yazi("small", y(d.aciklama, d.en)));
      sag.className = "indir";
      if (!acik || !parcalar.every(function (p) { return /^https:\/\//.test(p.adres); })) {
        var em = yazi("em", acik ? y("yakında", "soon") : y("kilitli", "locked"));
        if (!acik) em.prepend(ikon("kilit"));
        sag.appendChild(em);
      } else if (d.parcalar) {
        parcalar.forEach(function (p, i) {
          var ek = ad + " " + (i + 1) + "/" + parcalar.length;
          var a = bag(p.adres, y(ek + " indir, ", "Download " + ek + ", ") + p.boyut, [String(i + 1)], "parca");
          a.title = ek + " (" + p.boyut + ")";
          sag.appendChild(a);
        });
      } else {
        sag.appendChild(bag(d.adres, y(ad + " indir", "Download " + ad), [ikon("indir"), yazi("span", y("İndir", "Download"))], "tek"));
      }
      var kutu = document.createElement("span");
      kutu.className = "kutu"; kutu.appendChild(ikon(d.ikon));
      li.append(kutu, orta, sag);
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
  var film = document.getElementById("film"), video = film.querySelector("video");
  document.getElementById("izle").addEventListener("click", function () { film.showModal(); video.play().catch(function () {}); });
  document.getElementById("kapat").addEventListener("click", function () { film.close(); });
  film.addEventListener("click", function (e) { if (e.target === film) film.close(); });
  film.addEventListener("close", function () { video.pause(); });

  ettim.checked = false;
  dugme.addEventListener("click", function () { ing = !ing; dilYaz(); });
  ing = !/^(tr|az)/i.test(navigator.language || "tr");
  dilYaz();
})();
