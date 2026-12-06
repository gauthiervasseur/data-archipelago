// Mobile menu toggle.
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  news();
});

/* ------------------------------------------------------------------
   Newsletter: a Subscribe button in the menu, a band above the footer
   on every page, and a pop-up after a couple of minutes on the site.

   The site is static, so the address goes to a mailing-list service.
   Set NEWS.action to the service's embed-form URL and NEWS.field to the
   name of its email field. While action is empty, nothing is shown
   (add ?news-preview to a page URL to see it without sending anything).
   ------------------------------------------------------------------ */
const NEWS = {
  action: "",             // e.g. "https://buttondown.com/api/emails/embed-subscribe/<username>"
  field: "email",         // the email field name the service expects
  popupAfterMs: 120000,   // time on the site (all pages together) before the pop-up
  snoozeDays: 30,         // after "No thanks", wait this long before asking again
};

function news() {
  const preview = /[?&]news-preview\b/.test(location.search);
  if (!NEWS.action && !preview) return;

  const store = {
    get: (k) => { try { return localStorage.getItem("da-news-" + k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem("da-news-" + k, v); } catch (e) {} },
  };

  const PERKS = [
    ["New posts and solutions", "as soon as they land on the site and in the Chart Room."],
    ["Upcoming events", "the trainings and conferences we take part in."],
    ["Articles worth your time", "the good reads we find and want to share with you."],
  ];
  const perks = '<ul class="news-perks">' +
    PERKS.map(([b, t]) => `<li><strong>${b}</strong>: ${t}</li>`).join("") + "</ul>";

  let uid = 0;
  const form = (variant) => {
    const id = "news-email-" + (++uid);
    return `<form class="news-form ${variant}" novalidate>
      <label for="${id}" class="sr-only">Your email address</label>
      <input id="${id}" type="email" name="email" autocomplete="email" placeholder="you@example.com" required>
      <button class="btn" type="submit">Subscribe</button>
      <p class="news-fine">Unsubscribe in one click. We never share your address.</p>
      <p class="news-msg" role="status" aria-live="polite"></p>
    </form>`;
  };

  // 1. Subscribe button at the end of the menu.
  const nav = document.querySelector(".site-header .nav");
  if (nav) {
    const li = document.createElement("li");
    li.innerHTML = '<a href="#news" class="nav-news">Subscribe</a>';
    nav.appendChild(li);
  }

  // 2. Band above the footer.
  const footer = document.querySelector(".site-footer");
  if (footer) {
    const band = document.createElement("section");
    band.className = "news-band";
    band.id = "news";
    band.innerHTML = `<div class="wrap news-grid">
      <div>
        <span class="kicker">Ship's log</span>
        <h2>Get the news from the archipelago</h2>
        ${perks}
      </div>
      <div>${form("on-band")}</div>
    </div>`;
    footer.parentNode.insertBefore(band, footer);
  }

  // 3. Pop-up.
  const dlg = document.createElement("dialog");
  dlg.className = "news-dialog";
  dlg.setAttribute("aria-labelledby", "news-dialog-title");
  dlg.innerHTML = `<button class="news-close" type="button" aria-label="Close">×</button>
    <span class="kicker">Ship's log</span>
    <h2 id="news-dialog-title">Stay on deck</h2>
    <p>The book keeps sailing after the last page. Get the news by email:</p>
    ${perks}
    ${form("in-dialog")}
    <button class="news-later" type="button">No thanks</button>`;
  document.body.appendChild(dlg);

  const snooze = () => store.set("snoozed", String(Date.now()));
  dlg.querySelector(".news-close").addEventListener("click", () => { snooze(); dlg.close(); });
  dlg.querySelector(".news-later").addEventListener("click", () => { snooze(); dlg.close(); });
  dlg.addEventListener("cancel", snooze); // Esc
  dlg.addEventListener("click", (e) => { if (e.target === dlg) { snooze(); dlg.close(); } }); // backdrop

  // Sending.
  document.querySelectorAll(".news-form").forEach((f) => {
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = f.querySelector("input");
      const msg = f.querySelector(".news-msg");
      const email = input.value.trim();
      msg.className = "news-msg";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = "Please check the address.";
        msg.classList.add("show", "err");
        input.focus();
        return;
      }
      const btn = f.querySelector("button");
      btn.disabled = true;
      try {
        if (NEWS.action) {
          const body = new URLSearchParams();
          body.set(NEWS.field, email);
          // The service answers without CORS headers: send blind, as its own embed form would.
          await fetch(NEWS.action, { method: "POST", mode: "no-cors", body });
        }
        store.set("subscribed", "1");
        f.classList.add("done");
        msg.textContent = "Welcome aboard! Check your inbox to confirm your address.";
        msg.classList.add("show", "ok");
      } catch (err) {
        msg.textContent = "That didn't go through. Please try again in a moment.";
        msg.classList.add("show", "err");
      } finally {
        btn.disabled = false;
      }
    });
  });

  // Pop-up timing: count visible time across pages; ask once, then not again
  // for NEWS.snoozeDays after "No thanks", and never after subscribing.
  const wait = preview ? 3000 : NEWS.popupAfterMs;
  const snoozedAt = Number(store.get("snoozed") || 0);
  const snoozed = !preview && Date.now() - snoozedAt < NEWS.snoozeDays * 864e5;
  if (store.get("subscribed") && !preview) return;
  if (snoozed || typeof dlg.showModal !== "function") return;

  let spent = preview ? 0 : Number(store.get("time") || 0);
  let last = Date.now();
  const tick = () => {
    const now = Date.now();
    if (!document.hidden) spent += now - last;
    last = now;
    if (!preview) store.set("time", String(spent));
    if (spent >= wait) {
      clearInterval(timer);
      if (!document.querySelector("dialog[open]") && !store.get("subscribed")) {
        dlg.showModal();
        dlg.querySelector("input").focus();
        if (!preview) store.set("time", "0");
        snooze(); // shown once: the next ask waits the snooze period
      }
    }
  };
  const timer = setInterval(tick, 1000);
  document.addEventListener("visibilitychange", () => { last = Date.now(); });
}
