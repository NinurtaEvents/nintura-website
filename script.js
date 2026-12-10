(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();


// // pop up script

// (function () {
//   const modal = document.getElementById("contactModal");
//   const form = document.getElementById("contactForm");
//   const statusEl = document.getElementById("formStatus");
//   const openers = document.querySelectorAll("[data-open-modal]");
//   const closers = document.querySelectorAll("[data-close-modal]");
//   let lastFocused = null;

//   // ---------- Open / Close ----------
//   function openModal() {
//     lastFocused = document.activeElement;
//     modal.classList.add("is-open");
//     modal.setAttribute("aria-hidden", "false");
//     document.body.classList.add("modal-open");
//     setTimeout(() => document.getElementById("fullName").focus(), 250);
//   }

//   function closeModal() {
//     modal.classList.remove("is-open");
//     modal.setAttribute("aria-hidden", "true");
//     document.body.classList.remove("modal-open");
//     if (lastFocused) lastFocused.focus();
//   }

//   openers.forEach((el) =>
//     el.addEventListener("click", (e) => {
//       e.preventDefault();
//       openModal();
//     })
//   );
//   closers.forEach((el) => el.addEventListener("click", closeModal));

//   document.addEventListener("keydown", (e) => {
//     if (!modal.classList.contains("is-open")) return;
//     if (e.key === "Escape") closeModal();

//     // keep Tab focus inside the popup
//     if (e.key === "Tab") {
//       const focusable = modal.querySelectorAll(
//         'a[href], button:not([disabled]), input, select, textarea'
//       );
//       const first = focusable[0];
//       const last = focusable[focusable.length - 1];
//       if (e.shiftKey && document.activeElement === first) {
//         e.preventDefault();
//         last.focus();
//       } else if (!e.shiftKey && document.activeElement === last) {
//         e.preventDefault();
//         first.focus();
//       }
//     }
//   });

//   // ---------- Validation ----------
//   const rules = {
//     fullName: (v) => (v.trim().length < 2 ? "Please enter your full name" : ""),
//     email: (v) =>
//       /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email",
//     phone: (v) =>
//       /^[+]?[\d\s-]{10,14}$/.test(v.trim()) ? "" : "Please enter a valid phone number",
//     eventType: (v) => (!v ? "Please select an event type" : ""),
//     plans: (v) => (v.trim().length < 10 ? "Please tell us a bit more (min 10 characters)" : ""),
//   };

//   function validateField(name) {
//     const input = form.elements[name];
//     const wrap = input.closest(".field");
//     const msg = rules[name](input.value);
//     wrap.classList.toggle("has-error", !!msg);
//     wrap.querySelector(".error").textContent = msg;
//     return !msg;
//   }

//   Object.keys(rules).forEach((name) => {
//     const input = form.elements[name];
//     input.addEventListener("blur", () => validateField(name));
//     input.addEventListener("input", () => {
//       if (input.closest(".field").classList.contains("has-error")) validateField(name);
//     });
//   });

//   // ---------- Submit ----------
//   form.addEventListener("submit", async (e) => {
//     e.preventDefault();
//     statusEl.textContent = "";
//     statusEl.className = "form-status";

//     const allValid = Object.keys(rules).map(validateField).every(Boolean);
//     if (!allValid) return;

//     const btn = form.querySelector(".submit-btn");
//     const originalText = btn.textContent;
//     btn.disabled = true;
//     btn.textContent = "Sending...";

//     const data = Object.fromEntries(new FormData(form).entries());

//     try {
//       /* ---- Replace the URL below with your backend / form service ----
//          e.g. Formspree: https://formspree.io/f/your_id
//               Web3Forms: https://api.web3forms.com/submit (add access_key)  */
//       const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
//         method: "POST",
//         headers: { "Content-Type": "application/json", Accept: "application/json" },
//         body: JSON.stringify(data),
//       });

//       if (!res.ok) throw new Error("Request failed");

//       statusEl.textContent = "Thank you! We'll get in touch with you shortly.";
//       statusEl.classList.add("success");
//       form.reset();
//       setTimeout(closeModal, 2500);
//     } catch (err) {
//       statusEl.textContent = "Something went wrong. Please call or email us directly.";
//       statusEl.classList.add("fail");
//     } finally {
//       btn.disabled = false;
//       btn.textContent = originalText;
//     }
//   });
// })();

// pop up script

(function () {
  const modal = document.getElementById("contactModal");
  const form = document.getElementById("contactForm");
  const openers = document.querySelectorAll("[data-open-modal]");
  const closers = document.querySelectorAll("[data-close-modal]");
  let lastFocused = null;

  // ---------- Open / Close ----------
  function openModal() {
    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => document.getElementById("fullName").focus(), 250);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }

  openers.forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    })
  );
  closers.forEach((el) => el.addEventListener("click", closeModal));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeModal();

    if (e.key === "Tab") {
      const focusable = modal.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ---------- Validation ----------
  const rules = {
    fullName: (v) => (v.trim().length < 2 ? "Please enter your full name" : ""),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email",
    phone: (v) =>
      /^[+]?[\d\s-]{10,14}$/.test(v.trim()) ? "" : "Please enter a valid phone number",
    eventType: (v) => (!v ? "Please select an event type" : ""),
    plans: (v) => (v.trim().length < 10 ? "Please tell us a bit more (min 10 characters)" : ""),
  };

  function validateField(name) {
    const input = form.elements[name];
    const wrap = input.closest(".field");
    const msg = rules[name](input.value);
    wrap.classList.toggle("has-error", !!msg);
    wrap.querySelector(".error").textContent = msg;
    return !msg;
  }

  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    input.addEventListener("blur", () => validateField(name));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validateField(name);
    });
  });

  // ---------- Submit ----------
  // If any field is invalid, stop the form. If everything is valid,
  // the browser sends the form to Web3Forms by itself (set in the HTML).
  form.addEventListener("submit", (e) => {
    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) e.preventDefault();
  });
})();

