/* Intro animée de l'accueil.
   Jouée une fois par session (ajouter ?intro à l'adresse pour la revoir).
   Ne se joue pas si l'utilisateur a demandé moins d'animations, ni si GSAP n'a pas chargé.
   Fin : le nom devient le logo de la barre de navigation et l'accueil se monte. */
(function () {
  var root = document.documentElement;
  function done() { root.classList.remove("intro-running"); }
  if (!root.classList.contains("intro-running")) return;
  if (!window.gsap) { done(); return; }
  try { sessionStorage.setItem("introVue", "1"); } catch (e) {}

  var heart = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.5S1.6 15.3.3 8.6C-.6 4 2.3.5 6.2.5c2.6 0 4.5 1.4 5.8 3.4C13.3 1.9 15.2.5 17.8.5c3.9 0 6.8 3.5 5.9 8.1C22.4 15.3 12 21.5 12 21.5z"/></svg>';
  var tags = ["Création vidéo short-form", "Social media &amp; community", "Analyse de performance", "Site web &amp; SEO"];
  var ix = document.createElement("div");
  ix.className = "ix";
  ix.setAttribute("role", "presentation");
  ix.innerHTML =
    '<div class="ix-bg"></div>' +
    '<div class="ix-hook"><span class="ix-mask"><span>Des contenus</span></span><span class="ix-mask"><span>qui font <em>réagir</em>.</span></span></div>' +
    '<div class="ix-heart">' + heart + '</div>' +
    '<div class="ix-burst">' + new Array(11).join('<div class="ix-b">' + heart + '</div>') + '</div>' +
    '<div class="ix-ctx"><span class="ix-mask"><span class="ix-ctxi" style="display:block">Chez BBDO Paris, pour <b>McDonald\'s France</b></span></span></div>' +
    '<div class="ix-cnt ix-cnt1"><span class="ix-mask"><span class="ix-num" id="ix-n1">0</span></span><span class="ix-mask"><span class="ix-lab">de vues sur un post TikTok</span></span></div>' +
    '<div class="ix-cnt ix-cnt2"><span class="ix-mask"><span class="ix-num" id="ix-n2">0</span></span><span class="ix-mask"><span class="ix-lab">likes sur un seul commentaire</span></span></div>' +
    '<div class="ix-wipe"></div>' +
    '<div class="ix-name"><span class="ix-ln">' + Array.from("Léo Blondel").map(function (c) { return "<span>" + c + "</span>"; }).join("") + '</span>' +
    '<span class="ix-tags">' + tags.map(function (t) { return '<span class="ix-mask"><span class="ix-tag"><span class="ix-dot"></span>' + t + "</span></span>"; }).join("") + "</span></div>" +
    '<button class="ix-skip" type="button">Passer l\'intro</button>';
  document.body.appendChild(ix);
  window.introDemarree = true;

  var q = function (s) { return ix.querySelector(s); };
  var brand = document.querySelector(".nav .brand");
  var frame = document.querySelector(".home-hero .frame");
  var heroBadge = document.querySelector(".home-hero .badge");
  var l1 = q(".ix-ln");
  var m = function () { return Math.min(ix.clientWidth, ix.clientHeight) / 100; };
  var fr1 = function (v) { return v.toFixed(1).replace(".", ",") + " M"; };
  var fr2 = function (v) { return Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); };

  var tl = gsap.timeline({ onComplete: finish });
  if (brand) tl.set(brand, { opacity: 0 }, 0);
  function burst(at, turn) {
    var bs = ix.querySelectorAll(".ix-b");
    bs.forEach(function (b, i) {
      var a = (i / bs.length) * Math.PI * 2 - Math.PI / 2 + turn, r = 14 + (i % 3) * 4;
      tl.fromTo(b, { x: 0, y: 0, scale: .4, opacity: 1, rotate: 0 },
        { x: function () { return Math.cos(a) * r * m(); }, y: function () { return Math.sin(a) * r * m(); },
          scale: 1, rotate: i % 2 ? 20 : -20, opacity: 0, duration: .75, ease: "power2.out", immediateRender: false }, at);
    });
  }
  var c1 = { v: 0 }, c2 = { v: 0 }, D = 1.5;
  tl.fromTo(".ix-hook .ix-mask>span", { yPercent: 110 }, { yPercent: 0, duration: .7, ease: "power4.out", stagger: .12 }, 0)
    .to(".ix-hook .ix-mask>span", { yPercent: -110, duration: .4, ease: "power3.in", stagger: .06 }, 1.25)
    .fromTo(".ix-heart", { scale: 0 }, { scale: 1, duration: .5, ease: "back.out(2.2)" }, D)
    .to(".ix-heart", { scale: 1.3, duration: .12, ease: "power2.out", yoyo: true, repeat: 1 }, D + .55)
    .fromTo(".ix-ctxi", { yPercent: 110 }, { yPercent: 0, duration: .5, ease: "power3.out" }, D + .3);
  burst(D + .6, 0);
  tl.fromTo(".ix-cnt1 .ix-num", { yPercent: 110 }, { yPercent: 0, duration: .6, ease: "power4.out" }, D + .65)
    .fromTo(".ix-cnt1 .ix-lab", { yPercent: 110 }, { yPercent: 0, duration: .5, ease: "power3.out" }, D + .8)
    .fromTo(c1, { v: 0 }, { v: 8.7, duration: 1, ease: "power2.out", onUpdate: function () { q("#ix-n1").textContent = fr1(c1.v); } }, D + .65)
    .to(".ix-cnt1 .ix-num, .ix-cnt1 .ix-lab", { yPercent: -110, duration: .4, ease: "power3.in" }, D + 1.95)
    .set(".ix-cnt1", { opacity: 0 }, D + 2.2)
    .set(".ix-cnt2", { opacity: 1 }, D + 2.2)
    .to(".ix-heart", { scale: 1.3, duration: .12, ease: "power2.out", yoyo: true, repeat: 1 }, D + 2.2);
  burst(D + 2.25, .3);
  tl.fromTo(".ix-cnt2 .ix-num", { yPercent: 110 }, { yPercent: 0, duration: .6, ease: "power4.out" }, D + 2.25)
    .fromTo(".ix-cnt2 .ix-lab", { yPercent: 110 }, { yPercent: 0, duration: .5, ease: "power3.out" }, D + 2.4)
    .fromTo(c2, { v: 0 }, { v: 421500, duration: 1, ease: "power2.out", onUpdate: function () { q("#ix-n2").textContent = fr2(c2.v); } }, D + 2.25)
    .fromTo(".ix-wipe", { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: .45, ease: "power3.inOut" }, D + 3.4)
    .set(".ix-heart, .ix-cnt, .ix-ctx", { opacity: 0 }, D + 3.85).set(".ix-name", { opacity: 1 }, D + 3.85)
    .to(".ix-wipe", { scaleX: 0, transformOrigin: "right center", duration: .5, ease: "power3.inOut" }, D + 3.9)
    .fromTo(".ix-ln span", { yPercent: 105, fontVariationSettings: "'wdth' 62" }, { yPercent: 0, fontVariationSettings: "'wdth' 100", duration: .8, ease: "power4.out", stagger: .03 }, D + 3.95)
    .fromTo(".ix-tag", { yPercent: 120 }, { yPercent: 0, duration: .5, ease: "power3.out", stagger: .1 }, D + 4.6)
    .fromTo(".ix-dot", { scale: 0 }, { scale: 1, duration: .5, ease: "elastic.out(1,.45)", stagger: .1 }, D + 4.8);

  // Arrivée sur le vrai accueil
  var T = D + 5.6;
  tl.addLabel("accueil", T)
    .to(".ix-tag", { yPercent: 120, duration: .3, ease: "power3.in", stagger: .03 }, T)
    .to(".ix-skip", { opacity: 0, duration: .2 }, T)
    .add(function () { root.classList.remove("intro-running"); }, T + .1)
    .to(".ix-bg", { opacity: 0, duration: .5, ease: "power2.inOut" }, T + .1)
    .to(l1, { x: function () { return target().x; }, y: function () { return target().y; }, scale: function () { return target().s; },
      transformOrigin: "left center", duration: .7, ease: "expo.inOut" }, T + .05)
    .to(l1, { opacity: 0, duration: .2 }, T + .65);
  if (brand) tl.to(brand, { opacity: 1, duration: .2, clearProps: "opacity" }, T + .65);
  if (frame) {
    var img = frame.querySelector("img");
    tl.fromTo(frame, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .8, ease: "expo.inOut", clearProps: "clipPath" }, T + .1);
    if (img) tl.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 1.4, ease: "power3.out", clearProps: "transform" }, T + .1);
  }
  if (heroBadge) tl.fromTo(heroBadge, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .45, ease: "power3.out", clearProps: "all" }, T + .3);

  // Position et taille du logo de la barre de navigation, mesurées au moment de l'arrivée
  var cache;
  function target() {
    if (cache) return cache;
    var o = l1.getBoundingClientRect(), f = l1.firstElementChild.getBoundingClientRect();
    if (!brand) return (cache = { x: 0, y: -o.top, s: .3 });
    var b = brand.getBoundingClientRect();
    var s = parseFloat(getComputedStyle(brand).fontSize) / parseFloat(getComputedStyle(l1.firstElementChild).fontSize);
    var oy = o.top + o.height / 2;
    return (cache = {
      s: s,
      x: b.left - (o.left + s * (f.left - o.left)),
      y: (b.top + b.height / 2) - (oy + s * (f.top + f.height / 2 - oy))
    });
  }

  function finish() {
    root.classList.remove("intro-running");
    if (brand) brand.style.opacity = "";
    if (ix.parentNode) ix.parentNode.removeChild(ix);
    document.removeEventListener("keydown", onKey);
  }
  function skip() { if (tl.time() < T) tl.seek("accueil"); }
  function onKey(e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); skip(); } }
  q(".ix-skip").addEventListener("click", skip);
  document.addEventListener("keydown", onKey);

  // Si la police arrive après le début, on repart de zéro pour éviter un saut de mise en page
  if (document.fonts) document.fonts.ready.then(function () { if (tl.time() < .3) tl.restart(); });
})();
