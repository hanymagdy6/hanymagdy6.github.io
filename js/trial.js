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

  // Work page arrangement like the reference: same order, filters, category labels
  var REF = [["smart-portfolio","events","Portfolio 2025"],["rui-brew","branding","Branding · Case study"],["splasho","branding","Branding"],["clarena","social","Branding & social media"],["smart-vision","social","Social media & events"],["svs-events","events","Event branding"],["soul-fitness","social","Social media"],["essse-caffe","print","Branding & print"],["logo-brand","branding","Branding"],["el-ghazal","print","Branding & print"],["jabal-altair","branding","Branding · Graduation project"],["food-social","social","Social media"],["educational-center","social","Social media"],["leading-gulf","social","Social media"],["real-estate","social","Social media"],["pink-october","social","Social media"],["oct-war","social","Social media"],["art-photo","art","Art"],["sketches","art","Art"],["intrip-logo","branding","Logo"],["safe-zone","print","Print"]];
  var REFAR = {branding:"الهوية البصرية",social:"سوشيال ميديا",print:"المطبوعات",events:"فعاليات",art:"فن"};
  var FIL = [["all","All","الكل"],["branding","Branding","الهوية البصرية"],["social","Social media","سوشيال ميديا"],["print","Print","المطبوعات"],["events","Events","فعاليات"],["art","Art","فن"]];
  var wg = document.querySelector(".v-work .pgrid");
  if (wg) {
    var by = {};
    [].forEach.call(wg.querySelectorAll(".pcard"), function (a) {
      var href = a.getAttribute("href") || "";
      var sl = href.indexOf("#p-") === 0 ? href.slice(3) : href.replace(/\/$/, "");
      by[sl] = a;
    });
    REF.forEach(function (r) {
      var a = by[r[0]];
      if (!a) return;
      a.setAttribute("data-cat", r[1]);
      var p = a.querySelector(".pad");
      if (p) { p.setAttribute("data-ken", r[2]); p.setAttribute("data-kar", REFAR[r[1]]); }
      wg.appendChild(a);
    });
    var bar = document.createElement("div");
    bar.className = "tfilters";
    FIL.forEach(function (f, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "tfbtn" + (i ? "" : " on");
      b.setAttribute("data-f", f[0]); b.setAttribute("data-en", f[1]); b.setAttribute("data-ar", f[2]);
      b.addEventListener("click", function () {
        [].forEach.call(bar.children, function (x) { x.classList.toggle("on", x === b); });
        [].forEach.call(wg.querySelectorAll(".pcard"), function (c) {
          c.style.display = f[0] === "all" || c.getAttribute("data-cat") === f[0] ? "" : "none";
        });
      });
      bar.appendChild(b);
    });
    wg.parentNode.insertBefore(bar, wg);
    var paintF = function () {
      var ar = document.documentElement.lang === "ar";
      [].forEach.call(bar.children, function (b) { b.textContent = b.getAttribute(ar ? "data-ar" : "data-en"); });
    };
    paintF();
    new MutationObserver(paintF).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    paint();
  }
})();
