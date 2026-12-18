(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll(".site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  var form = document.getElementById("signup-form");
  var note = document.getElementById("signup-note");

  function showError(message) {
    if (!note) return;
    note.hidden = false;
    note.classList.remove("ok");
    note.classList.add("err");
    note.textContent = message;
  }

  function clearNote() {
    if (!note) return;
    note.hidden = true;
    note.classList.remove("ok", "err");
    note.textContent = "";
  }

  // MailerLite's embed script calls this after a successful subscribe.
  window.ml_webform_success_49571124 = function () {
    var formRow = document.querySelector("#signup .row-form");
    var successRow = document.querySelector("#signup .row-success");
    if (formRow) formRow.style.display = "none";
    if (successRow) {
      successRow.style.display = "block";
      successRow.hidden = false;
    }
  };

  if (form && note) {
    form.addEventListener("submit", function () {
      clearNote();
      window.setTimeout(function () {
        if (form.querySelector(".ml-error")) {
          showError("Please enter a valid email and complete the check below, then try again.");
        }
      }, 50);
    });
  }

  // Make sure links to a section (#news, #signup, #contact, ...) land on it,
  // including when the link points at the page that is already open.
  function scrollToHash(hash, smooth) {
    if (!hash || hash.length < 2) return;
    var target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    if (!target) return;
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
  }
  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest('a[href*="#"]') : null;
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    var url;
    try { url = new URL(link.href, location.href); } catch (e) { return; }
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    if (url.hash === location.hash) {
      event.preventDefault();
      scrollToHash(url.hash, true);
    } else {
      window.setTimeout(function () { scrollToHash(url.hash, false); }, 0);
    }
  });
  window.addEventListener("load", function () {
    if (location.hash) window.setTimeout(function () { scrollToHash(location.hash, false); }, 0);
  });
})();
