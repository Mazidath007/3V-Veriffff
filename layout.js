(function () {
  var headerSlot = document.getElementById("site-header");
  var footerSlot = document.getElementById("site-footer");

  if (!headerSlot || !footerSlot) {
    throw new Error("Les emplacements partagés du header et du footer sont absents.");
  }

  headerSlot.innerHTML = `
    <a class="skip-link" href="#main">Aller au contenu</a>
    <header id="top" class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="./index.html" aria-label="3V Vérif, accueil">
          <img src="./assets/img/3v-verif-logo.png" width="324" height="324" alt="">
          <span><span class="brand-name">3V <span>Vérif</span></span><span class="brand-tagline">Contrôle · Sécurité · Confiance</span></span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span><span></span>
        </button>
        <nav id="primary-navigation" class="primary-nav" aria-label="Navigation principale">
          <ul>
            <li><a href="./index.html" data-page="index.html">Accueil</a></li>
            <li class="dropdown">
              <button class="dropdown-toggle" type="button" aria-expanded="false" aria-controls="verification-menu">Vérifications</button>
              <div id="verification-menu" class="submenu">
                <a href="./vgp.html" data-page="vgp.html">VGP <span>Vérification générale périodique</span></a>
                <a href="./vms.html" data-page="vms.html">VMS <span>Vérification de mise en service</span></a>
                <a href="./vrs.html" data-page="vrs.html">VRS <span>Vérification de remise en service</span></a>
              </div>
            </li>
            <li><a href="./equipements.html" data-page="equipements.html">Équipements</a></li>
            <li><a href="./a-propos.html" data-page="a-propos.html">À propos</a></li>
            <li><a class="nav-cta" href="./devis.html" data-page="devis.html">Demander un devis</a></li>
          </ul>
        </nav>
      </div>
    </header>`;

  footerSlot.innerHTML = `
    <footer class="site-footer">
      <div class="wrap footer-grid">
        <div>
          <a class="footer-brand" href="./index.html"><img src="./assets/img/3v-verif-logo.png" width="324" height="324" alt="">3V Vérif</a>
          <p>Vérifications réglementaires des équipements professionnels en Auvergne-Rhône-Alpes.</p>
        </div>
        <div>
          <h2>Navigation</h2>
          <ul>
            <li><a href="./vgp.html">VGP</a></li>
            <li><a href="./vms.html">VMS</a></li>
            <li><a href="./vrs.html">VRS</a></li>
            <li><a href="./equipements.html">Équipements</a></li>
            <li><a href="./a-propos.html">À propos</a></li>
            <li><a href="./devis.html">Demander un devis</a></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href="tel:+33665332989">06 65 33 29 89</a></li>
            <li><a href="mailto:contact@3vverif.fr">contact@3vverif.fr</a></li>
            <li>Auvergne-Rhône-Alpes</li>
          </ul>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <span>© <span data-current-year></span> 3V Vérif</span>
        <nav class="footer-legal" aria-label="Informations légales">
          <a href="./mentions-legales.html#editeur">Mentions légales</a>
          <a href="./mentions-legales.html#confidentialite">Confidentialité</a>
        </nav>
      </div>
      <p class="footer-signature">Site conçu et réalisé par <a href="https://bureauplus.fr/" target="_blank" rel="noopener noreferrer"><strong>Bureauplus</strong></a></p>
      <a class="back-to-top" href="#top"><span aria-hidden="true">↑ </span>Retour en haut de page</a>
    </footer>`;

  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  headerSlot.querySelectorAll("[data-page]").forEach(function (link) {
    if (link.getAttribute("data-page") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  footerSlot.querySelector("[data-current-year]").textContent = String(new Date().getFullYear());

  var navigation = headerSlot.querySelector(".primary-nav");
  var menuButton = headerSlot.querySelector(".nav-toggle");
  var dropdown = headerSlot.querySelector(".dropdown");
  var dropdownButton = headerSlot.querySelector(".dropdown-toggle");

  function closeDropdown() {
    dropdown.classList.remove("is-open");
    dropdownButton.setAttribute("aria-expanded", "false");
  }

  function closeNavigation() {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    closeDropdown();
  }

  menuButton.addEventListener("click", function () {
    var isOpen = navigation.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  dropdownButton.addEventListener("click", function () {
    var isOpen = dropdown.classList.toggle("is-open");
    dropdownButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("click", function (event) {
    if (!dropdown.contains(event.target)) {
      closeDropdown();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeNavigation();
    }
  });
})();
