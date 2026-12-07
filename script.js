// RedPojok Landing Page Interactions (clean, beginner-friendly vanilla JS)

const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const yearEl = document.getElementById("yearNow");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// 1. Sticky header border on scroll
window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 12);
});

// 2. Mobile menu toggle
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Showcase category filtering
const filterButtons = document.querySelectorAll(".tab-btn");
const showcaseCards = document.querySelectorAll(".showcase-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter || "all";

    filterButtons.forEach((other) => {
      const isActive = other === btn;
      other.classList.toggle("active", isActive);
      other.setAttribute("aria-selected", String(isActive));
    });

    showcaseCards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = selected === "all" || category === selected;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

// 4. FAQ accordion
document.querySelectorAll(".faq-question").forEach((questionBtn) => {
  questionBtn.addEventListener("click", () => {
    const answer = questionBtn.nextElementSibling;
    const icon = questionBtn.querySelector(".faq-icon");
    const isExpanded = questionBtn.getAttribute("aria-expanded") === "true";

    questionBtn.setAttribute("aria-expanded", String(!isExpanded));
    if (answer) {
      answer.hidden = isExpanded;
    }
    if (icon) {
      icon.textContent = isExpanded ? "+" : "−";
    }
  });
});

// 5. Contact form client-side validation & instant feedback
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("visitorName")?.value.trim() || "";
    const email = document.getElementById("visitorEmail")?.value.trim() || "";
    const goal = document.getElementById("projectGoal")?.value.trim() || "";

    if (!name || !email.includes("@") || !goal) {
      formFeedback.classList.remove("success");
      formFeedback.textContent = "Please enter your name, a valid email, and what you want to build.";
      return;
    }

    formFeedback.classList.add("success");
    formFeedback.textContent = `Thanks ${name}! Your RedPojok inquiry preview is ready for "${goal}".`;
    contactForm.reset();
  });
}

// 6. Scroll reveal animation
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}
