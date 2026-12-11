/* ==========================================================================
   Sachin B A — Portfolio Vanilla JavaScript
   Features: Sticky nav state, active scroll spy, mobile menu, reveal observer,
   card spotlight hover, skill filter, copy email, form validation, back-to-top
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTopBtn = document.getElementById("back-to-top");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State
     ------------------------------------------------------------------------ */
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const setMobileMenuState = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.hidden = !isOpen;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const currentlyOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuState(!currentlyOpen);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => setMobileMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMobileMenuState(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        menuToggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMobileMenuState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Navigation Highlighting (Scroll Spy)
     ------------------------------------------------------------------------ */
  const setActiveNav = (sectionId) => {
    [...navLinks, ...mobileNavLinks].forEach((link) => {
      const target = link.getAttribute("data-section");
      link.classList.toggle("is-active", target === sectionId);
    });
  };

  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute("data-delay") || 0);
          window.setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Subtle Mouse Spotlight on Glass Cards
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    const spotlightCards = document.querySelectorAll("[data-spotlight]");
    spotlightCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Skill Category Filter Chips
     ------------------------------------------------------------------------ */
  const filterChips = document.querySelectorAll(".filter-chip");
  const skillCards = document.querySelectorAll(".skill-card");

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const selected = chip.getAttribute("data-filter");

      filterChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (selected === "all") {
          card.classList.remove("is-dimmed", "is-highlighted");
        } else if (category === selected) {
          card.classList.remove("is-dimmed");
          card.classList.add("is-highlighted");
        } else {
          card.classList.add("is-dimmed");
          card.classList.remove("is-highlighted");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy Email Micro-Interaction
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const contactEmailEl = document.getElementById("contact-email");

  if (copyEmailBtn && contactEmailEl) {
    copyEmailBtn.addEventListener("click", async () => {
      const emailText = contactEmailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailText);
        copyEmailBtn.textContent = "Copied";
        copyEmailBtn.classList.add("is-copied");
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
          copyEmailBtn.classList.remove("is-copied");
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Copied";
        window.setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Validation & Submission State
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  const validators = {
    name: (value) => {
      if (!value.trim()) return "Please enter your name.";
      if (value.trim().length < 2) return "Name must be at least 2 characters.";
      return "";
    },
    email: (value) => {
      if (!value.trim()) return "Please enter your email address.";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(value.trim())) return "Please enter a valid email address.";
      return "";
    },
    subject: (value) => {
      if (!value.trim()) return "Please enter a subject.";
      if (value.trim().length < 3) return "Subject must be at least 3 characters.";
      return "";
    },
    message: (value) => {
      if (!value.trim()) return "Please enter your message.";
      if (value.trim().length < 10) return "Message must be at least 10 characters.";
      return "";
    },
  };

  const validateField = (fieldName) => {
    const input = document.getElementById(fieldName);
    const errorEl = document.getElementById(`${fieldName}-error`);
    if (!input || !errorEl || !validators[fieldName]) return true;

    const message = validators[fieldName](input.value);
    errorEl.textContent = message;
    input.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  if (contactForm && formStatus && submitBtn) {
    let suppressEmptyBlur = false;

    Object.keys(validators).forEach((fieldName) => {
      const input = document.getElementById(fieldName);
      if (!input) return;

      input.addEventListener("blur", () => {
        if (suppressEmptyBlur && !input.value.trim()) return;
        validateField(fieldName);
      });
      input.addEventListener("input", () => {
        suppressEmptyBlur = false;
        if (input.classList.contains("is-invalid")) {
          validateField(fieldName);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.hidden = true;
      formStatus.className = "form-status";

      const isValid = Object.keys(validators)
        .map((field) => validateField(field))
        .every(Boolean);

      if (!isValid) {
        formStatus.textContent = "Please fix the highlighted fields before submitting.";
        formStatus.classList.add("is-error");
        formStatus.hidden = false;
        const firstInvalid = contactForm.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const labelSpan = submitBtn.querySelector(".btn-label");
      submitBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = "Sending...";

      window.setTimeout(() => {
        suppressEmptyBlur = true;
        submitBtn.disabled = false;
        if (labelSpan) labelSpan.textContent = "Send Message";

        contactForm.reset();
        Object.keys(validators).forEach((field) => {
          const input = document.getElementById(field);
          const err = document.getElementById(`${field}-error`);
          if (input) {
            input.classList.remove("is-invalid");
            input.removeAttribute("aria-invalid");
          }
          if (err) err.textContent = "";
        });

        formStatus.textContent =
          "Thank you for reaching out! Your message has been validated and prepared. (Static demo form — connect a backend or email service for live delivery.)";
        formStatus.classList.add("is-success");
        formStatus.hidden = false;
      }, 450);
    });
  }

  /* ------------------------------------------------------------------------
     9. Back-to-Top Button
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
});
