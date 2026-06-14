function ensureBootstrapIcons() {
  if (document.querySelector('link[data-bootstrap-icons="true"]')) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";
  link.setAttribute("data-bootstrap-icons", "true");
  document.head.appendChild(link);
}

function ensureToastContainer() {
  let box = document.getElementById("app-toast-container");
  if (box) return box;
  box = document.createElement("div");
  box.id = "app-toast-container";
  box.style.position = "fixed";
  box.style.right = "16px";
  box.style.bottom = "16px";
  box.style.zIndex = "1080";
  box.style.display = "grid";
  box.style.gap = "10px";
  document.body.appendChild(box);
  return box;
}

function showToast(message, kind) {
  const box = ensureToastContainer();
  const toast = document.createElement("div");
  const icon = kind === "error" ? "bi-exclamation-octagon" : "bi-check-circle";
  toast.innerHTML = `<i class="bi ${icon}" aria-hidden="true"></i><span>${message}</span>`;
  toast.style.display = "flex";
  toast.style.alignItems = "center";
  toast.style.gap = "8px";
  toast.style.padding = "10px 14px";
  toast.style.borderRadius = "12px";
  toast.style.color = "#fff";
  toast.style.background = kind === "error" ? "#a12d44" : "#173f7a";
  toast.style.boxShadow = "0 10px 22px rgba(9, 30, 66, 0.3)";
  toast.style.fontSize = "0.92rem";
  toast.style.opacity = "0";
  toast.style.transform = "translateY(8px)";
  toast.style.transition = "all .18s ease";
  box.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  });
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    setTimeout(() => toast.remove(), 220);
  }, 2200);
}

function prettifyButtons() {
  const labels = {
    search: "bi-search",
    reserve: "bi-bookmark-plus",
    submit: "bi-send",
    login: "bi-box-arrow-in-right",
    sign: "bi-person-plus",
    save: "bi-check2-circle",
    renew: "bi-arrow-repeat",
    cancel: "bi-x-circle",
    join: "bi-people",
    borrow: "bi-arrow-repeat",
    subscribe: "bi-envelope-plus"
  };
  document.querySelectorAll("button, a.btn").forEach((el) => {
    const text = (el.textContent || "").trim().toLowerCase();
    if (!text || el.querySelector(".bi")) return;
    const key = Object.keys(labels).find((k) => text.includes(k));
    if (!key) return;
    const icon = document.createElement("i");
    icon.className = `bi ${labels[key]} me-2`;
    icon.setAttribute("aria-hidden", "true");
    el.prepend(icon);
  });
}

function wireFallbackActions() {
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("This section is being prepared.", "ok");
    });
  });

  document.querySelectorAll('button[type="button"]').forEach((btn) => {
    if (btn.hasAttribute("data-functional")) return;
    btn.setAttribute("data-functional", "true");
    btn.addEventListener("click", () => {
      const text = (btn.textContent || "Action").trim();
      if (/renew/i.test(text)) return showToast("Book renewed successfully.", "ok");
      if (/cancel/i.test(text)) return showToast("Request cancelled.", "ok");
      if (/reserve/i.test(text)) return showToast("Added to reservations.", "ok");
      if (/join/i.test(text)) return showToast("You joined the waiting list.", "ok");
      if (/borrow/i.test(text)) return showToast("Book added again to your list.", "ok");
      showToast(`${text} completed.`, "ok");
    });
  });

  document.querySelectorAll("form").forEach((form) => {
    if (form.dataset.enhancedSubmit === "true") return;
    form.dataset.enhancedSubmit = "true";
    form.addEventListener("submit", (e) => {
      const action = (form.getAttribute("action") || "").trim();
      if (action === "#" || action === "") {
        e.preventDefault();
        showToast("Form submitted successfully.", "ok");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  ensureBootstrapIcons();
  const navToggle = document.querySelector(".navbar-toggler");
  const navMenu = document.querySelector("#nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("show");
    });
    document.addEventListener("click", (event) => {
      const clickedInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
      if (!clickedInsideNav && navMenu.classList.contains("show")) {
        navMenu.classList.remove("show");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const animatedCards = document.querySelectorAll(".card, .book-tile, .event-row");
  animatedCards.forEach((el, i) => {
    el.classList.add("fade-in");
    el.style.animationDelay = `${Math.min(i * 40, 320)}ms`;
  });

  prettifyButtons();
  // wireFallbackActions();
});
