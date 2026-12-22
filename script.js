/* ============================================================
   AAKRITI — interactions + GSAP motion layer
   ============================================================ */

(function () {
  "use strict";

  /* ---------- header scroll state ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("click", (e) => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- active nav link on scroll ---------- */
  const sections = [
    { id: "top", link: 'a[href="#top"]' },
    { id: "about", link: 'a[href="#about"]' },
    { id: "services", link: 'a[href="#services"]' },
    { id: "projects", link: 'a[href="#projects"]' },
    { id: "testimonials", link: 'a[href="#testimonials"]' },
    { id: "contact", link: 'a[href="#contact"]' },
  ];
  const setActiveLink = () => {
    const y = window.scrollY + 140;
    let current = "top";
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.offsetTop <= y) current = s.id;
    }
    nav.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
    const active = nav.querySelector(`a[href="#${current}"]`);
    if (active) active.classList.add("active");
    else nav.querySelector('a[href="#top"]').classList.add("active");
  };
  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- testimonials carousel ---------- */
  const testimonials = [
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

  let tstIndex = 0;
  const tstCard = document.getElementById("tstCard");
  const tstText = document.getElementById("tstText");
  const tstName = document.getElementById("tstName");
  const tstLoc = document.getElementById("tstLoc");

  const renderTestimonial = (i) => {
    const t = testimonials[i];
    tstCard.classList.add("switching");
    setTimeout(() => {
      tstText.textContent = t.text;
      tstName.textContent = t.name;
      tstLoc.textContent = t.loc;
      tstCard.classList.remove("switching");
    }, 320);
  };

  const tstPrev = document.getElementById("tstPrev");
  const tstNext = document.getElementById("tstNext");
  if (tstPrev) tstPrev.addEventListener("click", () => {
    tstIndex = (tstIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(tstIndex);
  });
  if (tstNext) tstNext.addEventListener("click", () => {
    tstIndex = (tstIndex + 1) % testimonials.length;
    renderTestimonial(tstIndex);
  });

  /* ---------- footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ============================================================
     GSAP MOTION LAYER
     ============================================================ */
  if (!window.gsap || !window.ScrollTrigger) {
    // GSAP didn't load — unhide everything and bail.
    document.documentElement.classList.remove("js");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "power3.out";

  /* ---------- reduced-motion: force final state immediately ---------- */
  if (reduceMotion) {
    document.documentElement.classList.remove("js"); // the CSS then forces opacity:1 on everything
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      if (!isNaN(target)) el.textContent = target + suffix;
    });
    return;
  }

  /* ---------- pre-animation offsets (opacity is handled by the .js CSS pre-hide) ---------- */
  // Hero
  gsap.set(".site-header", { y: -24 });
  gsap.set(".hero-kicker", { y: 22 });
  gsap.set(".hero-wordmark", { y: 34, scaleX: 1.0 });
  gsap.set(".hero-sub", { y: 20 });
  gsap.set(".hero-tagline", { y: 24 });
  gsap.set(".hero-desc", { y: 20 });
  gsap.set(".hero-actions > *", { y: 18 });
  gsap.set(".hero-stats", { y: 36 });
  gsap.set(".scroll-cue", { y: 10 });

  // Scroll-reveal containers and staggered children
  gsap.set(".reveal", { y: 30 });
  gsap.set(".about-copy .feature", { y: 22 });
  gsap.set(".featured-meta li", { y: 16 });
  gsap.set(".service-cards .service-card", { y: 44 });
  gsap.set(".project-grid .project-card", { y: 40 });
  gsap.set(".contact-item", { y: 22 });
  gsap.set(".cta-btn", { y: 16 });

  /* ---------- hero entrance timeline ---------- */
  const heroTL = gsap.timeline({ defaults: { ease: EASE } });
  heroTL
    // top chrome
    .to(".site-header", { y: 0, opacity: 1, duration: 0.7 }, 0.08)
    // kicker
    .to(".hero-kicker", { y: 0, opacity: 1, duration: 0.7 }, 0.22)
    // wordmark — big weight, slides up + stretches into its final scaleX
    .to(".hero-wordmark", {
      y: 0,
      opacity: 1,
      scaleX: 1.04,
      duration: 1.1,
      ease: "power4.out",
    }, 0.12)
    .to(".hero-sub", { y: 0, opacity: 1, duration: 0.7 }, 0.48)
    .to(".hero-tagline", { y: 0, opacity: 1, duration: 0.8 }, 0.58)
    .to(".hero-desc", { y: 0, opacity: 1, duration: 0.75 }, 0.7)
    .to(".hero-actions > *", { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 }, 0.8)
    .to(".hero-stats", { y: 0, opacity: 1, duration: 0.9 }, 0.95)
    .to(".scroll-cue", { y: 0, opacity: 1, duration: 0.6 }, 1.3);

  /* ---------- stat counters — fire when the stats bar comes into view ---------- */
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    const proxy = { val: 0 };
    gsap.to(proxy, {
      val: target,
      duration: 1.6,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = Math.round(proxy.val) + suffix;
      },
      scrollTrigger: {
        trigger: ".hero-stats",
        start: "top 92%",
        toggleActions: "play none none none",
        once: true,
      },
    });
  });

  /* ---------- hero background: subtle scroll-linked parallax + zoom ---------- */
  gsap.to(".hero-bg", {
    yPercent: -12,
    scale: 1.06,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  /* ---------- scroll-reveal helper ---------- */
  function revealTo(triggerSel, targetSel, opts) {
    opts = opts || {};
    const trigger = document.querySelector(triggerSel);
    if (!trigger) return;
    const targets = targetSel ? trigger.querySelectorAll(targetSel) : [trigger];
    if (!targets.length) return;
    gsap.to(targets, {
      y: 0,
      opacity: 1,
      duration: opts.duration || 0.8,
      ease: opts.ease || EASE,
      stagger: opts.stagger || 0,
      delay: opts.delay || 0,
      scrollTrigger: {
        trigger: trigger,
        start: opts.start || "top 86%",
        toggleActions: "play none none none",
        once: true,
      },
    });
  }

  // About
  revealTo(".about-copy", null, { duration: 0.9 });
  revealTo(".about-copy", ".feature", { stagger: 0.14, start: "top 80%", duration: 0.7 });
  revealTo(".about-media", null, { duration: 0.9 });

  // Services
  revealTo(".services-head", null, { duration: 0.7 });
  revealTo(".service-cards", null, { duration: 0.7 });
  revealTo(".service-cards", ".service-card", { stagger: 0.1, duration: 0.8, start: "top 82%" });

  // Projects
  revealTo(".projects-head", null, { duration: 0.7 });
  revealTo(".project-grid", null, { duration: 0.7 });
  revealTo(".project-grid", ".project-card", { stagger: 0.13, duration: 0.85, start: "top 82%" });

  // Featured project
  revealTo(".featured-copy", null, { duration: 0.9 });
  revealTo(".featured-copy", ".featured-meta li", { stagger: 0.09, start: "top 82%", duration: 0.55 });
  revealTo(".featured-media", null, { duration: 0.9 });

  // Testimonials
  revealTo(".testimonial-head", null, { duration: 0.7 });
  revealTo(".testimonial-wrap", null, { duration: 0.85, start: "top 84%" });

  // CTA / Contact
  revealTo(".cta-card", null, { duration: 1.0, start: "top 88%" });
  revealTo(".cta-card", ".contact-item", { stagger: 0.1, start: "top 85%", duration: 0.65 });
  revealTo(".cta-btn", null, { duration: 0.7, start: "top 92%" });

  /* ---------- subtle scrub parallax on interior images ---------- */
  const parallaxImages = [
    { sel: ".about-media img", amount: 8 },
    { sel: ".featured-media img", amount: 8 },
    { sel: ".cta-media img", amount: 10 },
    { sel: ".project-card img", amount: 6 },
  ];
  parallaxImages.forEach(({ sel, amount }) => {
    document.querySelectorAll(sel).forEach((img) => {
      if (!img) return;
      gsap.fromTo(
        img,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(
              "section, .about-grid, .featured-grid, .project-card, .cta-card, .project-grid"
            ) || img.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  });

  /* ---------- refresh after all assets load so trigger positions are correct ---------- */
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
