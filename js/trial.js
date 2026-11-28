(function () {
  var KIND = {
    "p-food-social": ["Food and supplements", "أغذية ومكملات"],
    "p-logo-brand": ["Logos and brand marks", "شعارات وعلامات تجارية"],
    "p-intrip-logo": ["Logo design", "تصميم شعار"],
    "p-real-estate": ["Real estate social media", "سوشيال ميديا عقارية"],
    "p-art-photo": ["Art and photography", "فن وتصوير"],
    "p-sketches": ["Sketches", "اسكتشات"],
    "p-rui-brew": ["Branding · Case study", "هوية بصرية · دراسة حالة"],
  };
  var DEF = ["Design project", "مشروع تصميم"];
  function arCount(n){return n===1?"صورة واحدة":n===2?"صورتان":n<=10?n+" صور":n+" صورة";}
  function enCount(n){return n+(n===1?" image":" images");}
  // hero
  var h = document.querySelector(".hhero"), me = h && h.querySelector("img.me");
  if (h && me && !h.querySelector(".tbg")) {
    var bg = document.createElement("img");
    bg.className = "tbg"; bg.src = me.getAttribute("src"); bg.alt = ""; bg.setAttribute("aria-hidden", "true");
    var sh = document.createElement("div"); sh.className = "tshade";
    h.insertBefore(sh, h.firstChild); h.insertBefore(bg, h.firstChild);
  }
  // cards
  [].forEach.call(document.querySelectorAll(".pcard"), function (a) {
    var href = a.getAttribute("href") || "";
    var slug = href.indexOf("#") === 0 ? href.slice(1) : href.replace(/\/$/, "").replace(/^\.\.\//, "");
    if (slug === "rui-brew") slug = "p-rui-brew";
    var em = a.querySelector("em"), n = em ? parseInt(em.textContent, 10) : 0;
    var k = KIND[slug] || DEF;
    var t = a.querySelector(".tag span") || a.querySelector(".tag");
    var pad = document.createElement("span"); pad.className = "pad";
    pad.setAttribute("data-n", n); pad.setAttribute("data-ken", k[0]); pad.setAttribute("data-kar", k[1]);
    var tag = document.createElement("span"); tag.className = "ptag";
    var tit = document.createElement("span"); tit.className = "ptit";
    tit.appendChild(t ? t.cloneNode(true) : document.createTextNode(""));
    var bl = document.createElement("span"); bl.className = "pblurb";
    var mt = document.createElement("span"); mt.className = "pmeta"; mt.innerHTML = "<span class='pn'></span><span class='pd'></span>";
    pad.appendChild(tag); pad.appendChild(tit); pad.appendChild(bl); pad.appendChild(mt);
    a.appendChild(pad);
  });
  function paint() {
    var ar = document.documentElement.lang === "ar";
    [].forEach.call(document.querySelectorAll(".pcard .pad"), function (p) {
      var n = +p.getAttribute("data-n");
      p.querySelector(".ptag").textContent = p.getAttribute(ar ? "data-kar" : "data-ken");
      p.querySelector(".pblurb").textContent = ar
        ? (n ? "معرض من " + arCount(n) + " بتصميم هاني مجدي." : "تصميم هاني مجدي.")
        : (n ? "A gallery of " + enCount(n) + ", designed by Hany Magdy." : "Designed by Hany Magdy.");
      p.querySelector(".pn").textContent = n ? (ar ? arCount(n) : enCount(n)) : "";
      p.querySelector(".pd").textContent = ar ? "هاني مجدي" : "Hany Magdy";
    });
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
