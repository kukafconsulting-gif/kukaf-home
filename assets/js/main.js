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

  /* 2. Accessible Contact Notice Modal */
  var dialog = document.getElementById("inquiry-dialog");
  var closeBtn = document.getElementById("inquiry-close-btn");
  var openButtons = document.querySelectorAll("[data-open-inquiry]");
  var closeButtons = document.querySelectorAll("[data-close-inquiry]");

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

  closeButtons.forEach(function (btn) {
    btn.addEventListener("click", closeInquiry);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeInquiry);
  }

  if (dialog) {
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeInquiry();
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

  function stripPrefix(str) {
    return String(str || "").replace(/^\s*\d+\s*-\s*/, "");
  }

  function renderBlogCards(container, posts) {
    var html = posts
      .map(function (post) {
        var readLabel = post.read_time ? post.read_time + " min read" : "";
        var category = stripPrefix(post.category || "Field Note");
        return (
          '<article class="blog-post-card">' +
          '<div class="post-card-top">' +
          '<span class="category-label">' + escapeHtml(category) + "</span>" +
          (readLabel ? '<span class="post-read-time">' + escapeHtml(readLabel) + "</span>" : "") +
          "</div>" +
          '<h3 class="post-card-title">' +
          '<a href="' + escapeHtml(post.url) + '">' + escapeHtml(post.title) + "</a>" +
          "</h3>" +
          '<p class="post-card-excerpt">' + escapeHtml(post.excerpt) + "</p>" +
          '<div class="post-card-footer">' +
          '<a class="post-card-read" href="' + escapeHtml(post.url) + '">Read &rarr;</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    container.innerHTML = html;
  }
})();
