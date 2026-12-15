// Inserisci gli 11 caratteri dell'ID YouTube di ciascun video.
const VIDEOS = [
  { id: "", title: "Ultimo video — titolo da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 1 da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 2 da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 3 da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 4 da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 5 da inserire", duration: "Durata da inserire" },
  { id: "", title: "Titolo del video 6 da inserire", duration: "Durata da inserire" },
];

// Aggiungi gli URL dei profili che vuoi rendere cliccabili.
const SOCIAL_LINKS = {
  instagram: "",
  tiktok: "https://www.tiktok.com/@idonthavename309?is_from_webapp=1&sender_device=pc",
  discord: "https://discord.com/users/1489988213195145369",
  twitch: "",
};

document.querySelectorAll("[data-video-card]").forEach((card, fallbackIndex) => {
  const index = Number(card.dataset.videoIndex ?? fallbackIndex);
  const video = VIDEOS[index];
  if (!video) return;

  const title = card.querySelector("[data-video-title]");
  const duration = card.querySelector("[data-video-duration]");
  if (title) title.textContent = video.title;
  if (duration) duration.textContent = video.duration;

  if (!/^[\w-]{11}$/.test(video.id)) return;

  const frame = card.querySelector("iframe");
  if (!frame) return;
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0`;
  frame.title = video.title;
  frame.hidden = false;
  const placeholder = card.querySelector(".video-placeholder");
  if (placeholder) placeholder.hidden = true;
});

const latestVideoLink = document.querySelector("[data-latest-video]");
if (latestVideoLink && /^[\w-]{11}$/.test(VIDEOS[0].id)) {
  latestVideoLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(VIDEOS[0].id)}`;
  latestVideoLink.setAttribute("aria-label", `Guarda il video: ${VIDEOS[0].title}`);
  const latestVideoDescription = latestVideoLink.querySelector("small");
  if (latestVideoDescription) latestVideoDescription.textContent = "Guarda l'ultimo video";
}

for (const [platform, url] of Object.entries(SOCIAL_LINKS)) {
  const link = document.querySelector(`[data-social="${platform}"]`);
  if (!link) continue;

  if (/^https:\/\/\S+$/i.test(url)) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.classList.remove("is-unconfigured");
    link.removeAttribute("aria-disabled");
    const description = link.querySelector("small");
    if (description) description.textContent = "Apri profilo";
  } else {
    link.classList.add("is-unconfigured");
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => event.preventDefault());
  }
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
if (menuToggle && mainNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Apri il menu");
    mainNav.classList.remove("is-open");
  };
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Apri il menu" : "Chiudi il menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".library-grid [data-category]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

const poll = document.querySelector("[data-poll]");
if (poll) {
  const storageKey = "amine-community-poll-choice";
  let choice = null;
  const status = poll.querySelector("[data-poll-status]");
  try {
    choice = window.localStorage.getItem(storageKey);
  } catch {
    if (status) status.textContent = "Il browser non consente di salvare la preferenza. Puoi comunque votare durante questa visita.";
  }

  const renderPoll = () => {
    poll.querySelectorAll("[data-vote]").forEach((button) => {
      const selected = button.dataset.vote === choice;
      button.setAttribute("aria-pressed", String(selected));
      button.classList.toggle("is-selected", selected);
      const result = button.querySelector("[data-result]");
      const bar = button.querySelector("[data-poll-bar]");
      if (result) result.textContent = selected ? "100%" : "0%";
      if (bar) bar.style.width = selected ? "100%" : "0%";
    });
    if (choice && status) {
      status.textContent = "Preferenza salvata solo su questo browser. Le percentuali non rappresentano voti globali.";
    }
  };

  poll.querySelectorAll("[data-vote]").forEach((button) => {
    button.addEventListener("click", () => {
      choice = button.dataset.vote;
      try {
        window.localStorage.setItem(storageKey, choice);
      } catch {
        if (status) status.textContent = "Preferenza attiva solo durante questa visita; il browser non consente di salvarla.";
      }
      renderPoll();
    });
  });
  renderPoll();
}

document.querySelectorAll("form[data-formsubmit]").forEach((form) => {
  const submitButton = form.querySelector('button[type="submit"]');
  const formNote = form.querySelector("[data-form-status]") || form.querySelector(".form-note");
  if (!submitButton || !formNote) return;

  const originalButtonContent = submitButton.innerHTML;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (window.location.protocol === "file:") {
      formNote.textContent =
        "Per inviare il modulo apri il sito con “Avvia anteprima.bat” oppure dalla pagina pubblicata.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "INVIO IN CORSO…";
    formNote.textContent = "Invio del messaggio in corso…";

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const endpoint = new URL(form.action);
      if (endpoint.hostname !== "formsubmit.co" || !endpoint.pathname.startsWith("/")) {
        throw new Error("Indirizzo del servizio email non valido.");
      }
      endpoint.pathname = `/ajax${endpoint.pathname}`;
      const values = Object.fromEntries(new FormData(form).entries());
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      const result = await response.json();

      if (!response.ok || String(result.success).toLowerCase() !== "true") {
        throw new Error(result.message || `Servizio email non disponibile (HTTP ${response.status}).`);
      }

      form.reset();
      formNote.textContent =
        "Messaggio inviato. Se è il primo invio, il destinatario deve prima confermare FormSubmit via email.";
    } catch (error) {
      formNote.textContent =
        error.name === "AbortError"
          ? "Il servizio email ha impiegato troppo tempo. Riprova tra poco."
          : `Invio non riuscito: ${error.message}`;
    } finally {
      window.clearTimeout(timeout);
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonContent;
    }
  });
});

const noticeKey = "amine-preview-notice-seen";
let showPreviewNotice = true;
try {
  showPreviewNotice = window.sessionStorage.getItem(noticeKey) !== "1";
  if (showPreviewNotice) window.sessionStorage.setItem(noticeKey, "1");
} catch {
  showPreviewNotice = true;
}

if (showPreviewNotice) {
  const notice = document.createElement("aside");
  notice.className = "preview-notice";
  notice.setAttribute("role", "status");
  notice.setAttribute("aria-live", "polite");

  const copy = document.createElement("div");
  copy.className = "preview-notice-copy";
  const title = document.createElement("strong");
  title.textContent = "SITO IN SVILUPPO";
  const message = document.createElement("span");
  message.textContent = "Questa è un'anteprima del sito AMINE.";
  copy.append(title, message);

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Chiudi avviso");
  closeButton.textContent = "×";
  notice.append(copy, closeButton);
  document.body.append(notice);

  const dismiss = () => notice.remove();
  const dismissTimer = window.setTimeout(dismiss, 10000);
  closeButton.addEventListener("click", () => {
    window.clearTimeout(dismissTimer);
    dismiss();
  });
}
