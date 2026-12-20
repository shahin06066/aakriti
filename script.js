/* ============================================================
   AAKRITI — interactions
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

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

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

  document.getElementById("tstPrev").addEventListener("click", () => {
    tstIndex = (tstIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(tstIndex);
  });

  document.getElementById("tstNext").addEventListener("click", () => {
    tstIndex = (tstIndex + 1) % testimonials.length;
    renderTestimonial(tstIndex);
  });

  /* ---------- hero parallax ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroBg = document.querySelector(".hero-bg");

  if (heroBg && !reduceMotion) {
    let ticking = false;
    const applyParallax = () => {
      const y = Math.min(window.scrollY * 0.2, 56);
      heroBg.style.transform = `translateY(${y}px) scale(1.04)`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(applyParallax);
        }
      },
      { passive: true }
    );
  }

  /* ---------- animated stat counters ---------- */
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1300;
    const delay = 450;
    const t0 = performance.now() + delay;
    const step = (now) => {
      const t = Math.min(Math.max((now - t0) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  /* ---------- footer year ---------- */
  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
