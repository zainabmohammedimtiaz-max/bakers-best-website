// Bakers Best — small client-side interactions using functions, arrays and DOM events.
var menuToggle = document.getElementById("menuToggle");
var mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
    var isOpen = mainNav.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "×" : "☰";
  });
}

// Newsletter form: HTML5 input types + JavaScript validation and submit event.
var newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("newsletterName").value.trim();
    var email = document.getElementById("newsletterEmail").value.trim();
    var message = document.getElementById("newsletterMessage");
    if (name === "" || email === "") {
      message.textContent = "Please complete both fields.";
      return;
    }
    message.textContent = "Thank you, " + name + " — you're on our list (demo only).";
    newsletterForm.reset();
  });
}

// Rewards points calculator: input event, arithmetic and a programmer-defined function.
var spendRange = document.getElementById("spendRange");
function calculatePoints(spend) {
  var monthly = spend;
  var yearly = monthly * 12;
  return [monthly, yearly];
}
function updateCalculator() {
  var spend = Number(spendRange.value);
  var points = calculatePoints(spend);
  document.getElementById("spendValue").textContent = spend.toLocaleString("en");
  document.getElementById("monthlyPoints").textContent = points[0].toLocaleString("en");
  document.getElementById("yearlyPoints").textContent = points[1].toLocaleString("en");
}
if (spendRange) {
  spendRange.addEventListener("input", updateCalculator);
  updateCalculator();
}

// Rewards membership form: required fields, checkbox and simple validation.
var rewardsForm = document.getElementById("rewardsForm");
if (rewardsForm) {
  rewardsForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("memberName").value.trim();
    var email = document.getElementById("memberEmail").value.trim();
    var phone = document.getElementById("memberPhone").value.trim();
    var consent = document.getElementById("memberConsent").checked;
    var message = document.getElementById("rewardsMessage");

    if (name === "" || email === "" || phone === "" || !consent) {
      message.textContent = "Please complete every field and tick the membership consent box.";
      return;
    }
    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      message.textContent = "Please enter a valid email address.";
      return;
    }
    message.textContent = "Welcome to Bakers Best, " + name + "! Your membership is ready in this demo.";
    rewardsForm.reset();
  });
}

// FAQ accordion: a for loop registers click handlers on each question.
var faqQuestions = document.querySelectorAll(".faq-question");
for (var i = 0; i < faqQuestions.length; i++) {
  faqQuestions[i].addEventListener("click", function () {
    var item = this.parentElement;
    item.classList.toggle("open");
    var expanded = item.classList.contains("open");
    this.setAttribute("aria-expanded", expanded);
  });
}


// Desktop navigation dropdowns: open on hover/focus only, and never stack.
(function () {
  var dropdowns = Array.prototype.slice.call(document.querySelectorAll(".main-nav .nav-dropdown"));
  if (!dropdowns.length) return;

  function closeOthers(activeDropdown) {
    dropdowns.forEach(function (dropdown) {
      if (dropdown !== activeDropdown) dropdown.removeAttribute("open");
    });
  }

  function closeAll() {
    dropdowns.forEach(function (dropdown) {
      dropdown.removeAttribute("open");
    });
  }

  dropdowns.forEach(function (dropdown) {
    var summary = dropdown.querySelector(":scope > summary");

    dropdown.addEventListener("pointerenter", function () {
      if (window.matchMedia("(min-width: 851px)").matches) {
        closeOthers(dropdown);
        dropdown.setAttribute("open", "");
      }
    });

    dropdown.addEventListener("pointerleave", function () {
      if (window.matchMedia("(min-width: 851px)").matches) {
        dropdown.removeAttribute("open");
      }
    });

    dropdown.addEventListener("focusin", function () {
      if (window.matchMedia("(min-width: 851px)").matches) {
        closeOthers(dropdown);
        dropdown.setAttribute("open", "");
      }
    });

    dropdown.addEventListener("focusout", function (event) {
      if (window.matchMedia("(min-width: 851px)").matches &&
          !dropdown.contains(event.relatedTarget)) {
        dropdown.removeAttribute("open");
      }
    });

    if (summary) {
      summary.addEventListener("click", function (event) {
        if (window.matchMedia("(min-width: 851px)").matches) {
          event.preventDefault();
          event.stopPropagation();
          closeOthers(dropdown);
          dropdown.setAttribute("open", "");
        }
      });
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAll();
  });

  window.addEventListener("resize", function () {
    if (!window.matchMedia("(min-width: 851px)").matches) closeAll();
  });
})();

// Homepage seasonal counter: duplicate the cards so the track loops without a jump.
var seasonTrack = document.getElementById("seasonProducts");
if (seasonTrack) {
  var originalSeasonCards = Array.prototype.slice.call(seasonTrack.children);
  originalSeasonCards.forEach(function (card) {
    var duplicate = card.cloneNode(true);
    duplicate.setAttribute("aria-hidden", "true");
    duplicate.querySelectorAll("a, button, input, select, textarea").forEach(function (control) {
      control.setAttribute("tabindex", "-1");
    });
    seasonTrack.appendChild(duplicate);
  });
}

// A small rotating recommendation adds a useful detail to the homepage hero.
var dailyBake = document.getElementById("dailyBake");
if (dailyBake) {
  var counterFavourites = ["Blood orange tart", "Fig & honey loaf", "Golden butter croissant", "Lemon & blueberry cupcake", "Pistachio & rose cookie"];
  var dailyIndex = Math.floor(Math.random() * counterFavourites.length);
  dailyBake.textContent = "A little recommendation from the counter: " + counterFavourites[dailyIndex] + ".";
}

// Rewards form: gentle focus and blur feedback before the full form is submitted.
var memberFields = document.querySelectorAll("#rewardsForm input[required]:not([type=checkbox])");
memberFields.forEach(function (field) {
  field.addEventListener("blur", function () {
    var invalid = field.value.trim() === "";
    if (field.type === "email" && !invalid) invalid = field.value.indexOf("@") === -1 || field.value.indexOf(".") === -1;
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  });
  field.addEventListener("input", function () {
    if (field.getAttribute("aria-invalid") === "true" && field.value.trim() !== "") field.setAttribute("aria-invalid", "false");
  });
});


// Motion study: reveal page copy and selected content as it enters the viewport.
(function () {
  var body = document.body;
  var pageClass = body.classList;
  var revealTargets = [];

  if (pageClass.contains("home-page")) {
    revealTargets = [
      ".hero-copy > *", ".hero-art", ".intro-grid", ".season-section .section-heading",
      ".season-motion-note", ".quote-band blockquote", ".newsletter-section > div", ".newsletter-form"
    ];
  } else if (pageClass.contains("sponsors-page")) {
    revealTargets = [
      ".sponsor-hero-copy > *", ".sponsor-stilllife", ".sponsor-intro-grid > *",
      ".partners-section .section-heading", ".partner-card", ".partner-details", ".partner-note > *", ".become-partner > *"
    ];
  } else if (pageClass.contains("builder-page")) {
    revealTargets = [".builder-heading > *", ".builder-step", ".builder-bottom > *"];
  } else if (pageClass.contains("rewards-page")) {
    revealTargets = [
      ".rewards-hero-copy > *", ".how-section .section-heading > *", ".step-card",
      ".calculator-copy > *", ".calculator-card", ".perks-section .section-heading > *",
      ".perk", ".join-copy > *", ".join-form", ".faq-section > *"
    ];
  }

  if (!revealTargets.length) return;
  var elements = [];
  revealTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (element) {
      if (elements.indexOf(element) === -1) elements.push(element);
    });
  });

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  elements.forEach(function (element, index) {
    element.classList.add("bb-reveal");
    element.style.setProperty("--bb-delay", (index < 8 ? index * 85 : (index % 4) * 65) + "ms");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("bb-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    elements.forEach(function (element) { observer.observe(element); });
  } else {
    elements.forEach(function (element) { element.classList.add("bb-visible"); });
  }
})();
