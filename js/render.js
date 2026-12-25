/* ==========================================================================
   RENDER.JS — GÉNÉRATION DYNAMIQUE DU HTML À PARTIR DE DATA.JS
   --------------------------------------------------------------------------
   Rôle : lire window.PORTFOLIO_DATA et injecter le HTML de chaque section
   dans les conteneurs vides de index.html.

   Convention :
   • Les textes simples (noms, descriptions, labels…) passent par escapeHTML()
     pour éviter toute injection HTML accidentelle.
   • Les « titres » (section.title, about.title, etc.) sont volontairement
     interprétés comme du HTML : ils contiennent uniquement les balises
     <span class="accent">…</span> définies dans data.js.
   • Aucun texte du CV n'est écrit ici : tout vient de data.js.

   Sommaire :
   1. Utilitaires (échappement, compteurs, en-tête de section)
   2. Navbar & hero
   3. À propos · Compétences · Projets · Certificats · Formation
   4. Contact · Footer · Métadonnées
   5. Lancement du rendu
   ========================================================================== */

(function () {
  "use strict";

  /* On récupère la source unique de vérité. Si data.js n'a pas été chargé,
     on s'arrête proprement avec un message clair dans la console. */
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("[portfolio] js/data.js n'a pas été chargé avant js/render.js.");
    return;
  }

  /* ========================================================================
     1. UTILITAIRES
     ======================================================================== */

  /**
   * Échappe les caractères spéciaux HTML d'une chaîne.
   * @param {*} value Toute valeur (convertie en chaîne).
   * @returns {string} chaîne sûre à insérer dans du HTML.
   */
  function escapeHTML(value) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return String(value ?? "").replace(/[&<>"']/g, (char) => map[char]);
  }

  /** Formate un entier sur 2 chiffres : 5 → "05". */
  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  /**
   * Texte « N projets affichés » avec accord singulier/pluriel.
   * Utilisé au rendu initial ET par interactions.js après un filtrage.
   */
  function formatProjectCount(count) {
    const label = count > 1 ? data.ui.projectsShownPlural : data.ui.projectsShownSingular;
    return `${count} ${label}`;
  }

  /** Les trois points colorés des barres de fenêtre (purement décoratifs). */
  function dotsHTML() {
    return '<span class="panel-bar__dots" aria-hidden="true"><span></span><span></span><span></span></span>';
  }

  /**
   * En-tête standard d'une section (label // + index + titre + chapeau).
   * @param {object} section Objet de data.js contenant label, index, title.
   * @param {string} titleId  id du <h2> pour aria-labelledby.
   * @param {string} [intro]  Chapeau optionnel.
   * @param {boolean} [withReveal=true] Ajoute la classe d'apparition au scroll.
   */
  function sectionHeader(section, titleId, intro = "", withReveal = true) {
    const total = pad2(Math.max(0, data.navigation.length - 1)); // 6 sections numérotées
    return `
      <header class="section-header${withReveal ? " reveal" : ""}">
        <p class="section-label">
          <span class="slash" aria-hidden="true">//</span>
          <span>${escapeHTML(section.label)}</span>
          <span class="section-rule" aria-hidden="true"></span>
          <span class="section-index">${escapeHTML(section.index)} / ${total}</span>
        </p>
        <h2 id="${titleId}" class="section-title">${section.title}</h2>
        ${intro ? `<p class="section-intro">${escapeHTML(intro)}</p>` : ""}
      </header>`;
  }

  /** Récupère un conteneur par son id et remplit son contenu HTML. */
  function mount(id, html) {
    const node = document.getElementById(id);
    if (node) node.innerHTML = html;
  }

  /* ========================================================================
     2. NAVBAR & HERO
     ======================================================================== */

  /** Construit le logo (à gauche de la navbar). */
  function renderBrand() {
    const id = data.identity;
    const html = `
      <a class="brand" href="#accueil" aria-label="${escapeHTML(id.displayName)} — Retour à l'accueil">
        <span class="brand__mark" aria-hidden="true">${escapeHTML(id.initials)}<span class="brand__cursor"></span></span>
        <span class="brand__text">
          <span class="brand__name">${escapeHTML(id.displayName)}</span>
          <span class="brand__role">${escapeHTML(id.role)}</span>
        </span>
      </a>`;
    mount("brand-slot", html);
  }

  /**
   * Construit la navigation complète :
   * bouton hamburger (mobile) + liste de liens vers les sections.
   * L'état actif est géré ensuite par interactions.js (scrollspy).
   */
  function renderNav() {
    const links = data.navigation
      .map(
        (item, index) => `
          <li>
            <a
              class="nav-link${index === 0 ? " is-active" : ""}"
              href="#${escapeHTML(item.id)}"
              data-nav-link="${escapeHTML(item.id)}"
              ${index === 0 ? 'aria-current="location"' : ""}
            >${escapeHTML(item.label)}</a>
          </li>`
      )
      .join("");

    const html = `
      <button
        class="nav-toggle"
        id="nav-toggle"
        type="button"
        aria-expanded="false"
        aria-controls="nav-menu"
        aria-label="${escapeHTML(data.ui.openMenu)}"
      >
        <span class="nav-toggle__box" aria-hidden="true"><span></span><span></span><span></span></span>
      </button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-list" role="list">${links}</ul>
      </div>`;
    mount("primary-nav", html);
  }

  /** Construit le contenu du hero (nom, rôle, texte, boutons d'action). */
  function renderHero() {
    const { identity, hero, ui } = data;

    const html = `
      <p class="hero-status">
        <span class="status-dot" aria-hidden="true"></span>
        <span>${escapeHTML(hero.statusLabel)}</span>
      </p>

      <p class="hero-eyebrow">
        <span class="slash" aria-hidden="true">//</span>
        <span>${escapeHTML(hero.eyebrow)}</span>
      </p>

      <h1 id="hero-title" class="hero-title">
        <span class="hero-title__line">${escapeHTML(identity.firstName)}</span>
        <span class="hero-title__line hero-title__line--accent">${escapeHTML(identity.lastName)}<span class="hero-title__dot">.</span></span>
      </h1>

      <p class="hero-role">
        <span class="hero-role__slash" aria-hidden="true">//</span>
        <span>${escapeHTML(hero.role)}</span>
      </p>

      <p class="hero-lead">${escapeHTML(hero.lead)}</p>

      <div class="hero-actions">
        <a class="btn btn--primary" href="#projets">
          ${escapeHTML(ui.viewProjects)}
          <span class="btn__arrow" aria-hidden="true">→</span>
        </a>
        <a class="btn btn--ghost" href="#contact">
          ${escapeHTML(ui.contactMe)}
          <span class="btn__arrow" aria-hidden="true">→</span>
        </a>
      </div>`;

    mount("hero-content", html);
  }

  /* ========================================================================
     3. SECTIONS DE CONTENU
     ======================================================================== */

  /** ----- 3.1 À PROPOS : profil, atouts, langues, centres d'intérêt ----- */
  function renderAbout() {
    const a = data.about;

    const strengths = a.softSkills
      .map(
        (skill, index) => `
          <li class="strength-item">
            <span class="strength-item__index">${pad2(index + 1)}</span>
            <span class="strength-item__name">${escapeHTML(skill)}</span>
            <span class="strength-item__mark" aria-hidden="true">+</span>
          </li>`
      )
      .join("");

    const languages = a.languages
      .map((lang) => `<li class="pill">${escapeHTML(lang.name)}</li>`)
      .join("");

    const interests = a.interests
      .map(
        (interest) =>
          `<li><span class="hash" aria-hidden="true">#</span>${escapeHTML(interest)}</li>`
      )
      .join("");

    const chips = a.profileChips
      .map((chip) => `<span class="about-profile__chip">${escapeHTML(chip)}</span>`)
      .join("");

    const html = `
      ${sectionHeader(a, "about-title", a.intro)}

      <div class="about-grid">
        <article class="about-profile panel reveal" aria-label="Texte de présentation">
          <div class="panel-bar">
            ${dotsHTML()}
            <span class="panel-bar__file">${escapeHTML(a.panelFile)}</span>
            <span class="panel-bar__tag">${escapeHTML(a.panelTag)}</span>
          </div>
          <div class="about-profile__body">
            <p class="mono-label"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(a.profileTitle)}</p>
            <p class="about-profile__text">${escapeHTML(a.profile)}</p>
            <div class="about-profile__foot">${chips}</div>
          </div>
        </article>

        <div class="about-side">
          <article class="about-strengths panel reveal" aria-labelledby="strengths-title">
            <div class="mini-head">
              <p class="mono-label" id="strengths-title"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(a.softSkillsTitle)}</p>
              <span class="mini-head__count">${pad2(a.softSkills.length)}</span>
            </div>
            <ul class="strength-list">${strengths}</ul>
          </article>

          <div class="about-meta-grid">
            <article class="about-mini panel reveal" aria-labelledby="languages-title">
              <p class="mono-label" id="languages-title"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(a.languagesTitle)}</p>
              <ul class="pill-list">${languages}</ul>
            </article>

            <article class="about-mini panel reveal" aria-labelledby="interests-title">
              <p class="mono-label" id="interests-title"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(a.interestsTitle)}</p>
              <ul class="interest-list">${interests}</ul>
            </article>
          </div>
        </div>
      </div>`;

    mount("about-content", html);
  }

  /** ----- 3.2 COMPÉTENCES : stack clée + 4 catégories de compétences ----- */
  function renderSkills() {
    const s = data.skills;

    const core = s.core
      .map(
        (item, index) => `
          <li class="core-item">
            <span class="core-item__index">${pad2(index + 1)}</span>
            <span class="core-item__name">${escapeHTML(item.name)}</span>
          </li>`
      )
      .join("");

    const categories = s.categories
      .map((category) => {
        const items = category.items
          .map(
            (item) => `
              <li class="skill-item">
                <span class="skill-item__dot" aria-hidden="true"></span>
                <span class="skill-item__name">${escapeHTML(item.name)}</span>
                <span class="skill-item__note">${escapeHTML(item.note)}</span>
              </li>`
          )
          .join("");

        return `
          <article class="skill-card panel reveal" aria-labelledby="skill-title-${escapeHTML(category.id)}">
            <header class="skill-card__head">
              <span class="skill-card__index" aria-hidden="true">${escapeHTML(category.index)}</span>
              <div>
                <h3 class="skill-card__title" id="skill-title-${escapeHTML(category.id)}">${escapeHTML(category.title)}</h3>
                <p class="skill-card__desc">${escapeHTML(category.description)}</p>
              </div>
            </header>
            <ul class="skill-list">${items}</ul>
          </article>`;
      })
      .join("");

    const html = `
      ${sectionHeader(s, "skills-title", s.intro)}

      <div class="skills-core reveal">
        <div class="skills-core__head">
          <p class="mono-label"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(s.coreTitle)}</p>
          <span class="skills-core__hint">${escapeHTML(s.coreHint)}</span>
        </div>
        <ul class="core-list">${core}</ul>
      </div>

      <div class="skills-grid">${categories}</div>`;

    mount("skills-content", html);
  }

  /** ----- 3.3 PROJETS : filtres dérivés des catégories + cartes projet ----- */
  function renderProjects() {
    const p = data.projectsSection;

    /* Chaque bouton de filtre affiche le nombre de projets correspondants.
       Le filtre « all » compte tous les projets ; les autres comptent les
       projets dont le tableau « categories » contient l'id du filtre. */
    const filters = data.projectFilters
      .map((filter, index) => {
        const count =
          filter.id === "all"
            ? data.projects.length
            : data.projects.filter((project) => project.categories.includes(filter.id)).length;
        return `
          <button
            class="filter-btn${index === 0 ? " is-active" : ""}"
            type="button"
            data-filter="${escapeHTML(filter.id)}"
            aria-pressed="${index === 0 ? "true" : "false"}"
          >
            <span>${escapeHTML(filter.label)}</span>
            <span class="filter-btn__count">${pad2(count)}</span>
          </button>`;
      })
      .join("");

    const cards = data.projects
      .map((project) => {
        const safeId = escapeHTML(project.id);
        const points = project.highlights
          .map((point) => `<li>${escapeHTML(point)}</li>`)
          .join("");
        const stack = project.stack
          .map((tech) => `<li>${escapeHTML(tech)}</li>`)
          .join("");
        const team = project.teamNote
          ? `
            <p class="project-card__team">
              <span class="mono-label"><span class="slash" aria-hidden="true">//</span> ÉQUIPE</span>
              ${escapeHTML(project.teamNote)}
            </p>`
          : "";

        return `
          <article
            class="project-card panel"
            data-project-id="${safeId}"
            data-categories="${escapeHTML(project.categories.join(" "))}"
            aria-labelledby="project-title-${safeId}"
          >
            <header class="project-card__head">
              <span class="project-card__number" aria-hidden="true">${escapeHTML(project.number)}</span>
              ${project.badge ? `<span class="project-card__badge">${escapeHTML(project.badge)}</span>` : ""}
            </header>

            <h3 class="project-card__title" id="project-title-${safeId}">${escapeHTML(project.title)}</h3>
            <p class="project-card__subtitle">${escapeHTML(project.subtitle)}</p>

            <p class="project-card__purpose">
              <span class="mono-label"><span class="slash" aria-hidden="true">//</span> BUT</span>
              ${escapeHTML(project.purpose)}
            </p>
            ${team}

            <div class="project-card__points">
              <p class="mono-label"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(project.pointsTitle)}</p>
              <ul class="point-list">${points}</ul>
            </div>

            <footer class="project-card__footer">
              <ul class="tech-tags" aria-label="Stack technique">${stack}</ul>
              <a
                class="repo-link"
                href="${escapeHTML(project.repo.url)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHTML(data.ui.viewRepo)} — ${escapeHTML(project.title)} (nouvel onglet)"
              >
                <span class="repo-link__label">
                  <span>${escapeHTML(data.ui.viewRepo)}</span>
                  <span class="repo-link__arrow" aria-hidden="true">↗</span>
                </span>
                <span class="repo-link__path">${escapeHTML(project.repo.label)}</span>
              </a>
            </footer>
          </article>`;
      })
      .join("");

    const more = data.projectsMore;
    const html = `
      ${sectionHeader(p, "projects-title", p.intro)}

      <div class="projects-toolbar reveal">
        <div class="filter-group" role="group" aria-label="Filtrer les projets par technologie">
          ${filters}
        </div>
        <p class="filter-status" id="projects-status" role="status" aria-live="polite">
          ${escapeHTML(formatProjectCount(data.projects.length))}
        </p>
      </div>

      <div class="projects-grid" id="projects-grid">${cards}</div>
      <p class="sr-only" id="projects-empty" hidden>Aucun projet ne correspond à ce filtre.</p>

      <div class="projects-more panel reveal">
        <div>
          <p class="mono-label"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(more.label)}</p>
          <p class="projects-more__text">${escapeHTML(more.text)}</p>
        </div>
        <a
          class="btn btn--ghost"
          href="${escapeHTML(more.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${escapeHTML(more.ctaLabel)}
          <span class="btn__arrow btn__arrow--diag" aria-hidden="true">↗</span>
        </a>
      </div>`;

    mount("projects-content", html);
  }

  /** ----- 3.4 CERTIFICATS : cartes vérifiables (badge « Exemple » si isExample) ----- */
  function renderCertificates() {
    const section = data.certificatesSection;
    const certificates = data.certificates || [];
    const hasExample = certificates.some((cert) => cert.isExample);

    const notice = hasExample
      ? `
        <div class="cert-notice reveal" role="note">
          <span class="cert-notice__tag">${escapeHTML(data.ui.exampleFlag.toUpperCase())}</span>
          <p>${escapeHTML(section.exampleNotice)}</p>
        </div>`
      : "";

    let cards = "";
    if (certificates.length === 0) {
      cards = `<p class="empty-state">${escapeHTML(data.ui.noCertificate)}</p>`;
    } else {
      cards = certificates
        .map((cert) => {
          const isExample = Boolean(cert.isExample);
          const skills = cert.skills
            .map((skill) => `<li>${escapeHTML(skill)}</li>`)
            .join("");

          // Un libellé accessible différent pour les exemples et les vrais certificats
          const verifyAria = isExample
            ? `${data.ui.verifyCertificate} — ${cert.title} — ${cert.issuer} (exemple)`
            : `${data.ui.verifyCertificate} — ${cert.title} — ${cert.issuer}`;

          return `
            <article
              class="cert-card panel reveal"
              data-certificate-id="${escapeHTML(cert.id)}"
              data-example="${isExample ? "true" : "false"}"
              aria-labelledby="cert-title-${escapeHTML(cert.id)}"
            >
              <span class="cert-card__seal" aria-hidden="true">CERT</span>

              <div class="cert-card__top">
                <span class="cert-card__issuer">${escapeHTML(cert.issuer)}</span>
                ${isExample ? `<span class="cert-card__flag">${escapeHTML(data.ui.exampleFlag)}</span>` : ""}
              </div>

              <h3 class="cert-card__title" id="cert-title-${escapeHTML(cert.id)}">${escapeHTML(cert.title)}</h3>

              <dl class="cert-card__meta">
                <div class="cert-meta__item">
                  <dt>Date d'obtention</dt>
                  <dd>${escapeHTML(cert.date)}</dd>
                </div>
                <div class="cert-meta__item">
                  <dt>Identifiant</dt>
                  <dd><code>${escapeHTML(cert.credentialId)}</code></dd>
                </div>
              </dl>

              <ul class="tech-tags" aria-label="Compétences associées">${skills}</ul>

              <a
                class="cert-card__verify"
                href="${escapeHTML(cert.verifyUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHTML(verifyAria)}"
              >
                <span>${escapeHTML(data.ui.verifyCertificate)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>`;
        })
        .join("");
    }

    const html = `
      ${sectionHeader(section, "certificates-title", section.intro)}
      ${notice}
      <div class="certs-grid">${cards}</div>`;

    mount("certificates-content", html);
  }

  /** ----- 3.5 FORMATION : timeline verticale ----- */
  function renderEducation() {
    const section = data.educationSection;
    const items = data.education
      .map((item) => {
        const location = item.location
          ? `<span class="sep" aria-hidden="true">·</span>${escapeHTML(item.location)}`
          : "";
        return `
          <li class="timeline__item reveal">
            <span class="timeline__dot" aria-hidden="true"></span>
            <div class="timeline__head">
              <span class="timeline__period">${escapeHTML(item.period)}</span>
              <span class="timeline__tag">${escapeHTML(item.tag)}</span>
            </div>
            <div class="timeline__card panel">
              <h3 class="timeline__degree">${escapeHTML(item.degree)}</h3>
              <p class="timeline__school">${escapeHTML(item.school)}${location}</p>
            </div>
          </li>`;
      })
      .join("");

    const html = `
      ${sectionHeader(section, "education-title", section.intro)}
      <ol class="timeline">${items}</ol>`;

    mount("education-content", html);
  }

  /* ========================================================================
     4. CONTACT, FOOTER & MÉTADONNÉES
     ======================================================================== */

  /** ----- 4.1 CONTACT : email copiable, téléphone, localisation, réseaux ----- */
  function renderContact() {
    const c = data.contactSection;
    const contact = data.contact;

    const html = `
      <div class="contact-grid">
        <div class="contact-copy reveal">
          ${sectionHeader(c, "contact-title", c.intro, false)}
          <p class="contact-availability">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${escapeHTML(c.availability)}</span>
          </p>
        </div>

        <div class="contact-card panel reveal">
          <div class="panel-bar">
            ${dotsHTML()}
            <span class="panel-bar__file">${escapeHTML(c.panelFile)}</span>
            <span class="panel-bar__tag">${escapeHTML(c.panelTag)}</span>
          </div>

          <div class="contact-card__body">
            <p class="mono-label"><span class="slash" aria-hidden="true">//</span> ${escapeHTML(c.emailLabel.toUpperCase())}</p>
            <a class="contact-email" href="mailto:${escapeHTML(contact.email)}">${escapeHTML(contact.email)}</a>

            <div class="contact-actions">
              <a class="btn btn--primary" href="mailto:${escapeHTML(contact.email)}">
                ${escapeHTML(c.writeEmail)}
                <span class="btn__arrow" aria-hidden="true">→</span>
              </a>
              <button
                class="btn btn--ghost copy-btn"
                type="button"
                data-copy="email"
              >${escapeHTML(data.ui.copyEmail)}</button>
            </div>

            <dl class="contact-list">
              <div class="contact-list__item">
                <dt>${escapeHTML(c.phoneLabel.toUpperCase())}</dt>
                <dd><a href="${escapeHTML(contact.phoneHref)}">${escapeHTML(contact.phoneDisplay)}</a></dd>
              </div>
              <div class="contact-list__item">
                <dt>${escapeHTML(c.locationLabel.toUpperCase())}</dt>
                <dd>${escapeHTML(contact.location)}</dd>
              </div>
            </dl>

            <div class="contact-socials" aria-label="${escapeHTML(c.socialsTitle)}">
              <a
                class="social-link"
                href="${escapeHTML(contact.github.url)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHTML(contact.github.label)} — ${escapeHTML(contact.github.display)} (nouvel onglet)"
              >
                <span class="social-link__label">${escapeHTML(contact.github.label)}</span>
                <span class="social-link__value">${escapeHTML(contact.github.display)}</span>
                <span class="social-link__arrow" aria-hidden="true">↗</span>
              </a>
              <a
                class="social-link"
                href="${escapeHTML(contact.linkedin.url)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="${escapeHTML(contact.linkedin.label)} — ${escapeHTML(contact.linkedin.display)} (nouvel onglet)"
              >
                <span class="social-link__label">${escapeHTML(contact.linkedin.label)}</span>
                <span class="social-link__value">${escapeHTML(contact.linkedin.display)}</span>
                <span class="social-link__arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>`;

    mount("contact-content", html);
  }

  /** ----- 4.2 PIED DE PAGE : marque, copyright, retour haut ----- */
  function renderFooter() {
    const f = data.footer;
    const id = data.identity;
    const year = new Date().getFullYear();

    const html = `
      <div class="footer-top-row">
        <div class="footer-brand">
          <span class="brand__mark brand__mark--small" aria-hidden="true">${escapeHTML(id.initials)}<span class="brand__cursor"></span></span>
          <div>
            <p class="footer-name">${escapeHTML(id.displayName)}</p>
            <p class="footer-role">${escapeHTML(f.role)}</p>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p class="footer-copy">© ${year} ${escapeHTML(id.displayName)}. ${escapeHTML(f.rights)}</p>
        <a class="footer-top-link" href="#accueil">
          ${escapeHTML(f.backToTop)}
          <span aria-hidden="true">↑</span>
        </a>
      </div>`;

    mount("footer-content", html);
  }

  /** Met à jour le titre de l'onglet et la meta description depuis data.js. */
  function renderMeta() {
    document.title = data.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", data.meta.description);
    document.documentElement.setAttribute("lang", "fr");
  }

  /* ========================================================================
     5. LANCEMENT DU RENDU
     ======================================================================== */

  /**
   * Rend toutes les sections dans l'ordre.
   * La classe .js-ready sur <html> active les styles d'apparition au scroll
   * définis dans base.css (uniquement quand JavaScript fonctionne).
   */
  function renderAll() {
    document.documentElement.classList.add("js-ready");
    renderMeta();
    renderBrand();
    renderNav();
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderCertificates();
    renderEducation();
    renderContact();
    renderFooter();
  }

  // On expose les utilitaires dont interactions.js a besoin.
  window.PortfolioApp = {
    data,
    escapeHTML,
    formatProjectCount,
  };

  // Les scripts sont chargés avec « defer » : le DOM est déjà prêt.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll, { once: true });
  } else {
    renderAll();
  }
})();
