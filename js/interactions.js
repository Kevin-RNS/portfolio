/* ==========================================================================
   INTERACTIONS.JS — TOUTE LA LOGIQUE INTERACTIVE DU PORTFOLIO
   --------------------------------------------------------------------------
   Rôle : donner vie aux éléments générés par render.js, sans framework.

   Sommaire :
   1. Navbar : menu mobile, lien actif (scrollspy), barre de progression
   2. Apparition des sections au défilement (IntersectionObserver)
   3. Filtres dynamiques de la section Projets
   4. Copie de l'adresse email + notifications toast
   5. Initialisation générale
   ========================================================================== */

(function () {
  "use strict";

  const app = window.PortfolioApp;
  const data = window.PORTFOLIO_DATA;

  // Sans data.js / render.js, inutile d'aller plus loin.
  if (!app || !data) {
    console.error("[portfolio] js/data.js et js/render.js doivent être chargés avant js/interactions.js.");
    return;
  }

  const ui = data.ui;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. NAVBAR : MENU MOBILE, SCROLLSPY, BARRE DE PROGRESSION
     ======================================================================== */

  function initNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    const links = Array.from(document.querySelectorAll("[data-nav-link]"));
    const progressBar = document.getElementById("scroll-progress-bar");
    const mobileQuery = window.matchMedia("(max-width: 1080px)");

    /* ----- 1.1 Ouverture / fermeture du menu mobile ----- */
    function isMenuOpen() {
      return toggle?.getAttribute("aria-expanded") === "true";
    }

    function setMenu(open) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? ui.closeMenu : ui.openMenu);
      menu.classList.toggle("is-open", open);
      // Sur mobile, on bloque le défilement de la page derrière le menu ouvert.
      document.body.classList.toggle("nav-open", open);
    }

    function closeMenu() {
      setMenu(false);
    }

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const willOpen = !isMenuOpen();
        setMenu(willOpen);
        // Si le menu s'ouvre, on place le focus sur le premier lien pour le clavier.
        if (willOpen) {
          const firstLink = menu.querySelector("a, button");
          if (firstLink) firstLink.focus({ preventScroll: true });
        }
      });
    }

    // Un clic sur n'importe quel lien du menu le referme.
    if (menu) {
      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
    }

    // Échap referme le menu et rend le focus au bouton hamburger.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isMenuOpen()) {
        closeMenu();
        toggle?.focus();
      }
    });

    // Un clic en dehors de l'en-tête referme le menu mobile.
    document.addEventListener("click", (event) => {
      if (!isMenuOpen()) return;
      if (header && !header.contains(event.target)) closeMenu();
    });

    // Repasser en desktop referme le menu pour éviter un état incohérent.
    const handleBreakpointChange = (event) => {
      if (!event.matches) closeMenu();
    };
    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleBreakpointChange);
    } else if (typeof mobileQuery.addListener === "function") {
      // Compatibilité anciens navigateurs
      mobileQuery.addListener(handleBreakpointChange);
    }

    /* ----- 1.2 En-tête au scroll + barre de progression de lecture ----- */
    let ticking = false;

    function updateScrollUI() {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      if (header) header.classList.toggle("is-scrolled", scrollY > 12);
      if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      ticking = false;
    }

    function requestScrollUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
    updateScrollUI();

    /* ----- 1.3 Scrollspy : met en évidence la section visible ----- */
    const sections = data.navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    function setActiveSection(id) {
      links.forEach((link) => {
        const active = link.dataset.navLink === id;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && sections.length) {
      // Bande de détection : entre 35 % et 45 % de la hauteur de l'écran.
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveSection(entry.target.id);
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((section) => spy.observe(section));
    } else {
      // Solution de repli sans IntersectionObserver : calcul au scroll.
      const fallbackSpy = () => {
        const marker = window.scrollY + window.innerHeight * 0.4;
        let current = sections[0]?.id;
        sections.forEach((section) => {
          if (section.offsetTop <= marker) current = section.id;
        });
        if (current) setActiveSection(current);
      };
      window.addEventListener("scroll", fallbackSpy, { passive: true });
      fallbackSpy();
    }
  }

  /* ========================================================================
     2. APPARITION DES SECTIONS AU DÉFILEMENT
     ------------------------------------------------------------------------
     Toutes les sections marquées .reveal dans render.js sont masquées par CSS
     puis révélées une à une lorsqu'elles entrent dans le viewport.
     Si l'utilisateur préfère réduire les animations, tout est affiché d'un coup.
     ======================================================================== */
  function initReveal() {
    const elements = Array.from(document.querySelectorAll(".reveal"));
    if (!elements.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((element) => observer.observe(element));
  }

  /* ========================================================================
     3. FILTRES DYNAMIQUES DES PROJETS
     ------------------------------------------------------------------------
     Chaque bouton possède data-filter="python" (ou "all", "php", "godot"…).
     Chaque carte projet possède data-categories="python" (ou "php").
     Au clic :
       • on met à jour aria-pressed et la classe .is-active du bouton ;
       • on masque/affiche les cartes avec l'attribut HTML hidden ;
       • on met à jour le compteur annoncé aux lecteurs d'écran ;
       • les cartes réaffichées rejouent leur animation d'entrée.
     ======================================================================== */
  function initProjectFilters() {
    const buttons = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-project-id]"));
    const status = document.getElementById("projects-status");
    const empty = document.getElementById("projects-empty");

    if (!buttons.length || !cards.length) return;

    function applyFilter(filterId) {
      let visibleCount = 0;

      buttons.forEach((button) => {
        const active = button.dataset.filter === filterId;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
        const shouldShow = filterId === "all" || categories.includes(filterId);
        const wasHidden = card.hidden;

        if (shouldShow) visibleCount += 1;
        card.hidden = !shouldShow;

        // Rejoue l'animation d'entrée uniquement pour les cartes qui réapparaissent.
        if (shouldShow && wasHidden && !reduceMotion) {
          card.style.animation = "none";
          void card.offsetWidth; // force le navigateur à recalculer le style
          card.style.animation = "";
        }
      });

      if (status) status.textContent = app.formatProjectCount(visibleCount);
      if (empty) {
        // Le message « aucun projet » n'est visible que s'il y a réellement 0 résultat.
        if (visibleCount === 0) {
          empty.hidden = false;
        } else {
          empty.hidden = true;
        }
      }
    }

    buttons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    });
  }

  /* ========================================================================
     4. COPIE DE L'EMAIL + TOASTS
     ======================================================================== */

  /**
   * Affiche une notification furtive en bas à droite (ou en bas sur mobile).
   * @param {string} message Texte à annoncer dans la région aria-live.
   */
  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;

    const toast = document.createElement("div");
    toast.className = "toast";

    const dot = document.createElement("span");
    dot.className = "toast__dot";
    dot.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = message;

    toast.append(dot, text);
    region.appendChild(toast);

    // On conserve au maximum 3 notifications empilées.
    while (region.children.length > 3) {
      region.removeChild(region.firstElementChild);
    }

    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  /**
   * Copie un texte dans le presse-papiers.
   * Utilise l'API Clipboard si disponible, sinon un textarea temporaire.
   * @param {string} text
   * @returns {Promise<boolean>} true si la copie a réussi.
   */
  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (error) {
        // On tente la méthode de secours ci-dessous.
      }
    }

    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.className = "clipboard-helper";
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, helper.value.length);
      const success = document.execCommand("copy");
      helper.remove();
      return success;
    } catch (error) {
      return false;
    }
  }

  function initCopyButtons() {
    const buttons = Array.from(document.querySelectorAll('[data-copy="email"]'));
    if (!buttons.length) return;

    buttons.forEach((button) => {
      let resetTimer = null;

      button.addEventListener("click", async () => {
        const success = await copyToClipboard(data.contact.email);

        if (!success) {
          showToast(ui.copyError);
          return;
        }

        showToast(ui.toastEmailCopied);

        // Retour visuel temporaire sur le bouton : le libellé devient « Email copié ! ».
        window.clearTimeout(resetTimer);
        button.textContent = ui.copiedEmail;
        button.classList.add("is-copied");

        resetTimer = window.setTimeout(() => {
          button.textContent = ui.copyEmail;
          button.classList.remove("is-copied");
        }, 2200);
      });
    });
  }

  /* ========================================================================
     5. INITIALISATION GÉNÉRALE
     ======================================================================== */

  function init() {
    initNavigation();
    initReveal();
    initProjectFilters();
    initCopyButtons();
  }

  // Les scripts sont chargés avec « defer » : le DOM et le rendu sont prêts.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
