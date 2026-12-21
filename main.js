(function () {
  var situationResult = document.getElementById("situation-result");
  var situations = {
    new: {
      label: "La VMS est la piste à examiner lors d’une mise en service.",
      href: "./vms.html",
      link: "En savoir plus sur la VMS"
    },
    service: {
      label: "La VGP est la piste à examiner pour un équipement déjà en service.",
      href: "./vgp.html",
      link: "En savoir plus sur la VGP"
    },
    changed: {
      label: "La VRS est la piste à examiner après certaines réparations ou modifications.",
      href: "./vrs.html",
      link: "En savoir plus sur la VRS"
    }
  };

  if (situationResult) {
    document.querySelectorAll("[data-situation]").forEach(function (button) {
      button.addEventListener("click", function () {
        var choice = situations[button.getAttribute("data-situation")];
        document.querySelectorAll("[data-situation]").forEach(function (option) {
          option.setAttribute("aria-pressed", String(option === button));
        });
        situationResult.innerHTML = choice.label + ' <a href="' + choice.href + '">' + choice.link + "</a>. La situation doit être confirmée pour chaque équipement.";
      });
    });
  }

  var form = document.getElementById("quote-form");
  if (!form) {
    return;
  }

  var verification = document.getElementById("verification");
  var requestedType = new URLSearchParams(window.location.search).get("verification");
  if (verification && ["VGP", "VMS", "VRS"].indexOf(requestedType) !== -1) {
    verification.value = requestedType;
  }

  var status = document.getElementById("form-status");
  var prepared = document.getElementById("prepared-request");
  var preview = document.getElementById("request-preview");
  var emailLink = document.getElementById("open-email");
  var copyStatus = document.getElementById("copy-status");
  var emailAddress = "contact@3vverif.fr";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }

    var values = new FormData(form);
    var lines = [
      "Nom : " + values.get("nom"),
      "Entreprise : " + (values.get("entreprise") || "Non précisée"),
      "Téléphone : " + values.get("telephone"),
      "E-mail : " + (values.get("email") || "Non précisé"),
      "Vérification : " + (values.get("verification") || "À préciser"),
      "Équipement : " + values.get("equipement"),
      "Lieu d’intervention : " + values.get("lieu"),
      "",
      "Message :",
      values.get("message")
    ];
    var body = lines.join("\n");
    var subject = "Demande de devis 3V Vérif";

    preview.value = body;
    emailLink.href = "mailto:" + emailAddress + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    prepared.hidden = false;
    status.textContent = "Votre demande est prête. Ouvrez votre application e-mail ou copiez le texte ci-dessous pour l’envoyer manuellement.";
  });

  async function copyToClipboard(text) {
    if (!navigator.clipboard || !window.isSecureContext) {
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      return false;
    }
  }

  document.getElementById("copy-request").addEventListener("click", async function () {
    var copied = await copyToClipboard(preview.value);
    if (copied) {
      copyStatus.textContent = "Le texte de la demande a été copié.";
      return;
    }
    preview.focus();
    preview.select();
    copyStatus.textContent = "La copie automatique n’est pas disponible. Le texte est sélectionné : copiez-le manuellement.";
  });

  document.getElementById("copy-email").addEventListener("click", async function () {
    var copied = await copyToClipboard(emailAddress);
    if (copied) {
      copyStatus.textContent = "L’adresse e-mail a été copiée.";
      return;
    }
    copyStatus.textContent = "La copie automatique n’est pas disponible. Sélectionnez l’adresse affichée pour la copier.";
  });
})();
