(function () {
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  var header = document.querySelector(".header");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      document.body.classList.toggle("nav-open");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
      });
    });
  }

  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window && reveals.length) {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    reveals.forEach(function (el) {
      obs.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  var video = document.querySelector(".hero__video");
  if (video && "IntersectionObserver" in window) {
    var vObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (ent) {
          if (ent.isIntersecting) {
            var p = video.play();
            if (p && typeof p.catch === "function") {
              p.catch(function () {});
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );
    vObs.observe(video);
  }

  function fillParticles(containerId, count) {
    var el = document.getElementById(containerId);
    if (!el || reduceMotion) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var s = document.createElement("span");
      s.className = "hero__bubble";
      s.style.setProperty("--bx", Math.random() * 100 + "%");
      s.style.setProperty("--bd", (10 + Math.random() * 16) + "s");
      s.style.setProperty("--bdel", Math.random() * 12 + "s");
      s.style.setProperty("--bs", (2 + Math.random() * 6) + "px");
      frag.appendChild(s);
    }
    el.appendChild(frag);
  }

  fillParticles("heroParticles", 70);
  fillParticles("menuHeroParticles", 36);

  var storySec = document.querySelector(".story-caspian");
  var storyImg = document.querySelector(".story-caspian__img");
  if (storySec && storyImg && !reduceMotion) {
    function updateStoryParallax() {
      var r = storySec.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      if (r.bottom < 0 || r.top > vh) return;
      var t = 1 - (r.top + r.height * 0.35) / (vh + r.height * 0.5);
      t = Math.max(0, Math.min(1, t));
      var y = (t - 0.5) * 28;
      var sc = 1.04 + t * 0.04;
      storyImg.style.transform = "scale(" + sc.toFixed(3) + ") translateY(" + y.toFixed(1) + "px)";
    }
    window.addEventListener("scroll", updateStoryParallax, { passive: true });
    window.addEventListener("resize", updateStoryParallax, { passive: true });
    updateStoryParallax();
  }

  var cg = document.getElementById("cursorGlow");
  var ring = document.getElementById("cursorRing");
  var heroContent = document.getElementById("heroContent");

  if (finePointer && !reduceMotion) {
    var ringX = 0;
    var ringY = 0;
    var targetX = 0;
    var targetY = 0;

    function ringLoop() {
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(ringLoop);
    }

    if (cg) {
      cg.style.display = "block";
    }
    if (ring) {
      ringLoop();
    }

    window.addEventListener(
      "pointermove",
      function (e) {
        targetX = e.clientX;
        targetY = e.clientY;
        if (cg) {
          cg.style.left = e.clientX + "px";
          cg.style.top = e.clientY + "px";
        }
        if (heroContent && window.scrollY < window.innerHeight * 1.1) {
          var px = (e.clientX / window.innerWidth - 0.5) * 2;
          var py = (e.clientY / window.innerHeight - 0.5) * 2;
          heroContent.style.transform =
            "translate(" + (px * 14).toFixed(2) + "px," + (py * 11).toFixed(2) + "px)";
        }
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", function () {
      if (heroContent) {
        heroContent.style.transform = "";
      }
    });
  }
})();
