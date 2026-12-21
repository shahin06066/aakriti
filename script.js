/* ============================================================
   AAKRITI — interactions (GSAP-powered)
   ============================================================ */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  /* ---------- header scroll state ---------- */
  var header = document.querySelector(".site-header");

  var onScroll = function () {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");

  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", function (e) {
    if (
      nav.classList.contains("open") &&
      !nav.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- active nav link on scroll ---------- */
  var sections = [
    { id: "top", link: 'a[href="#top"]' },
    { id: "about", link: 'a[href="#about"]' },
    { id: "services", link: 'a[href="#services"]' },
    { id: "projects", link: 'a[href="#projects"]' },
    { id: "testimonials", link: 'a[href="#testimonials"]' },
    { id: "contact", link: 'a[href="#contact"]' },
  ];

  var setActiveLink = function () {
    var y = window.scrollY + 140;
    var current = "top";
    for (var i = 0; i < sections.length; i++) {
      var el = document.getElementById(sections[i].id);
      if (el && el.offsetTop <= y) current = sections[i].id;
    }
    nav.querySelectorAll("a").forEach(function (a) { a.classList.remove("active"); });
    var active = nav.querySelector('a[href="#' + current + '"]');
    if (active) active.classList.add("active");
    else nav.querySelector('a[href="#top"]').classList.add("active");
  };

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- testimonials carousel ---------- */
  var testimonials = [
    {
      text: "Aakriti Architects transformed our vision into a stunning reality. Their attention to detail and commitment to excellence made the entire journey seamless and enjoyable.",
      name: "Ritika & Arjun Mehta",
      loc: "Ambala",
    },
    {
      text: "From the first sketch to the final handover, the team understood exactly what our brand needed. Our new office space has transformed how clients perceive us.",
      name: "Karan Malhotra",
      loc: "Chandigarh",
    },
    {
      text: "They designed a home that feels both grand and deeply personal. Every corner has a purpose, every material a reason. We couldn't be happier.",
      name: "Sneha & Rohan Kapoor",
      loc: "Panchkula",
    },
  ];

  var tstIndex = 0;
  var tstCard = document.getElementById("tstCard");
  var tstText = document.getElementById("tstText");
  var tstName = document.getElementById("tstName");
  var tstLoc = document.getElementById("tstLoc");

  var renderTestimonial = function (i) {
    var t = testimonials[i];
    tstCard.classList.add("switching");
    setTimeout(function () {
      tstText.textContent = t.text;
      tstName.textContent = t.name;
      tstLoc.textContent = t.loc;
      tstCard.classList.remove("switching");
    }, 320);
  };

  document.getElementById("tstPrev").addEventListener("click", function () {
    tstIndex = (tstIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(tstIndex);
  });

  document.getElementById("tstNext").addEventListener("click", function () {
    tstIndex = (tstIndex + 1) % testimonials.length;
    renderTestimonial(tstIndex);
  });

  /* ---------- footer year ---------- */
  document.getElementById("year").textContent = String(new Date().getFullYear());

  /* ---------- stat counters ---------- */
  var setCountersInstant = function () {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (isNaN(target)) return;
      el.textContent = target + (el.getAttribute("data-suffix") || "");
    });
  };

  var animateCounters = function () {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      if (isNaN(target)) return;
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: function () {
          el.textContent = Math.round(obj.v) + suffix;
        },
      });
    });
  };

  /* ---------- GSAP animation layer ---------- */
  if (!hasGsap) {
    /* library missing — show everything, no animation */
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.style.opacity = "1";
    });
    setCountersInstant();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  if (reduceMotion) {
    /* CSS unhides .reveal under prefers-reduced-motion; just finalize counters */
    setCountersInstant();
    return;
  }

  /* ===== hero entrance timeline (on load) ===== */
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(".site-header", { y: -18, opacity: 0, duration: 0.7 }, 0.05)
    .from(".hero-kicker", { y: 24, opacity: 0, duration: 0.8 }, 0.28)
    .from(
      ".hero-wordmark",
      { y: 46, opacity: 0, letterSpacing: "0.26em", duration: 1.15, ease: "expo.out" },
      0.34
    )
    .from(".hero-sub", { y: 22, opacity: 0, duration: 0.85 }, 0.58)
    .from(".hero-tagline", { y: 26, opacity: 0, duration: 0.85 }, 0.68)
    .from(".hero-desc", { y: 24, opacity: 0, duration: 0.85 }, 0.78)
    .from(".hero-actions", { y: 24, opacity: 0, duration: 0.85 }, 0.9)
    .from(".hero-stats", { y: 28, opacity: 0, duration: 0.9 }, 1.02)
    .add(animateCounters, 1.05)
    .from(".scroll-cue", { opacity: 0, duration: 0.8 }, 1.3);

  /* ===== scroll reveals (per element) ===== */
  gsap.utils.toArray(".reveal").forEach(function (el) {
    gsap.fromTo(
      el,
      { y: 36, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        immediateRender: true,
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      }
    );
  });

  /* ===== staggered groups inside reveal containers ===== */
  gsap.fromTo(
    ".service-cards .service-card",
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.75,
      stagger: 0.09,
      ease: "power3.out",
      immediateRender: true,
      scrollTrigger: { trigger: ".service-cards", start: "top 82%", once: true },
    }
  );

  gsap.fromTo(
    ".project-grid .project-card",
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      immediateRender: true,
      scrollTrigger: { trigger: ".project-grid", start: "top 82%", once: true },
    }
  );

  gsap.fromTo(
    ".about-copy .feature",
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.13,
      ease: "power3.out",
      immediateRender: true,
      scrollTrigger: { trigger: ".about-copy", start: "top 80%", once: true },
    }
  );

  /* ===== image settle (subtle zoom-out on enter) ===== */
  gsap.utils.toArray(".about-media img, .featured-media img").forEach(function (img) {
    gsap.from(img, {
      scale: 1.16,
      duration: 1.6,
      ease: "power2.out",
      immediateRender: true,
      scrollTrigger: { trigger: img, start: "top 88%", once: true },
      clearProps: "transform",
    });
  });

  /* ===== hero parallax (scrubbed) ===== */
  gsap.to(".hero-bg", {
    y: 90,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.5 },
  });

  /* keep trigger positions fresh after full load */
  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
})();
