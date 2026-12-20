/* Kukaf Consulting (kukaf.com) — Lightweight UI & Live Blog Feed
   Zero dependencies, GitHub Pages compatible */
(function () {
  "use strict";

  /* 1. Mobile Navigation Drawer */
  var menuBtn = document.getElementById("mobile-menu-btn");
  var drawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!menuBtn || !drawer) return;
    drawer.hidden = !open;
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      setDrawerOpen(drawer.hidden);
    });

    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a, button")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });
  }

  /* 2. Accessible Advisory Inquiry Modal & Email Copy */
  var dialog = document.getElementById("inquiry-dialog");
  var closeBtn = document.getElementById("inquiry-close-btn");
  var inquiryForm = document.getElementById("inquiry-form");
  var openButtons = document.querySelectorAll("[data-open-inquiry]");

  function openInquiry() {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function closeInquiry() {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  }

  openButtons.forEach(function (btn) {
    btn.addEventListener("click", openInquiry);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeInquiry);
  }

  if (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeInquiry();
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var recipient = inquiryForm.getAttribute("data-recipient") || "advisory@kukaf.com";
      var name = (document.getElementById("inq-name") || {}).value || "";
      var herd = (document.getElementById("inq-herd") || {}).value || "Not specified";
      var focus = (document.getElementById("inq-focus") || {}).value || "General Technical Inquiry";
      var notes = (document.getElementById("inq-notes") || {}).value || "";

      var subject = "[Kukaf Advisory] " + focus + (name ? " — " + name.trim() : "");
      var bodyLines = [
        "Name: " + name.trim(),
        "Milking Herd Size: " + herd.trim(),
        "Focus Area: " + focus,
        "",
        "Barn Parameters / Question:",
        notes.trim() || "(Add details here)"
      ];

      var mailtoUrl =
        "mailto:" +
        encodeURIComponent(recipient) +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyLines.join("\n"));

      window.location.href = mailtoUrl;
      closeInquiry();
    });
  }

  var copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "advisory@kukaf.com";
      var original = copyBtn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () {
            copyBtn.textContent = original;
          }, 1800);
        });
      }
    });
  }

  /* 3. Live Blog Preview (async fetch from blog.kukaf.com/feed.json with static fallback) */
  var blogGrid = document.getElementById("live-blog-grid");
  if (blogGrid) {
    var feedUrl = blogGrid.getAttribute("data-feed-url");
    if (feedUrl && typeof fetch === "function") {
      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timer = controller
        ? setTimeout(function () {
            controller.abort();
          }, 3000)
        : null;

      fetch(feedUrl, controller ? { signal: controller.signal } : undefined)
        .then(function (res) {
          if (!res.ok) throw new Error("Feed unavailable");
          return res.json();
        })
        .then(function (posts) {
          if (timer) clearTimeout(timer);
          if (!Array.isArray(posts) || !posts.length) return;
          renderBlogCards(blogGrid, posts.slice(0, 3));
        })
        .catch(function () {
          if (timer) clearTimeout(timer);
          /* Silently retain pre-rendered static fallback cards */
        });
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBlogCards(container, posts) {
    var html = posts
      .map(function (post) {
        var readLabel = post.read_time ? post.read_time + " min read" : "";
        var category = post.category || "Technical Briefing";
        return (
          '<article class="blog-post-card">' +
          '<div class="post-card-top">' +
          '<span class="category-pill">' + escapeHtml(category) + "</span>" +
          (readLabel ? '<span class="post-read-time">' + escapeHtml(readLabel) + "</span>" : "") +
          "</div>" +
          '<h3 class="post-card-title">' +
          '<a href="' + escapeHtml(post.url) + '">' + escapeHtml(post.title) + "</a>" +
          "</h3>" +
          '<p class="post-card-excerpt">' + escapeHtml(post.excerpt) + "</p>" +
          '<div class="post-card-footer">' +
          '<time class="post-card-date"' +
          (post.date_iso ? ' datetime="' + escapeHtml(post.date_iso) + '"' : "") +
          ">" + escapeHtml(post.date) + "</time>" +
          '<a class="post-card-read" href="' + escapeHtml(post.url) + '">Read &rarr;</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    container.innerHTML = html;
  }
})();
