// Install offer and installed-app behaviour. This is a classic script loaded
// after the inline script that builds the cards, so every game link exists by
// the time it runs.
(() => {
  const DISMISS_KEY = "games-install-dismissed";

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  // Games are same-origin, so they open inside the installed app, which is what
  // we want. Links to other sites (the repo links, mainly) are outside the
  // app's scope: followed normally from the installed app they would open
  // inside the app window with a browser bar. A new browsing context usually
  // sends them to the full browser instead, and keeps this page in place. In a
  // normal tab, links behave as they always did.
  if (isStandalone) {
    for (const link of document.querySelectorAll("a[href]")) {
      const target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin) {
        link.target = "_blank";
        link.rel = "noopener";
      }
    }
    return;
  }

  const userAgent = window.navigator.userAgent;
  // iPadOS 13 and later present a desktop Mac user agent, so the Macintosh
  // check with touch support is the only way to recognise an iPad.
  const isIOS =
    (/iPad|iPhone|iPod/.test(userAgent) ||
      (/Macintosh/.test(userAgent) && window.navigator.maxTouchPoints > 1)) &&
    // The instructions describe Safari's Share menu. Other iOS browsers put
    // Share elsewhere, so they get no card rather than wrong instructions.
    !/CriOS|FxiOS|EdgiOS|OPiOS|GSA/.test(userAgent);

  let installCard = null;
  let deferredPrompt = null;

  const isDismissed = () => localStorage.getItem(DISMISS_KEY) === "1";

  const setCardSpace = () => {
    if (!installCard || installCard.hidden) {
      return;
    }
    // The card is fixed, so reserve enough room at the end of the page for the
    // last game card to scroll clear of it.
    document.documentElement.style.setProperty(
      "--install-card-space",
      `${installCard.offsetHeight + 32}px`,
    );
  };

  const hideInstallCard = () => {
    if (!installCard || installCard.hidden) {
      return;
    }
    installCard.hidden = true;
    document.body.classList.remove("install-card-open");
  };

  const dismissInstallCard = () => {
    localStorage.setItem(DISMISS_KEY, "1");
    hideInstallCard();
  };

  const chooseInstall = async () => {
    if (!deferredPrompt) {
      return;
    }
    // A prompt event can only be used once, so clear it before awaiting to
    // stop a second tap from calling prompt() on it again.
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    promptEvent.prompt();
    await promptEvent.userChoice;
    hideInstallCard();
  };

  const createShareIcon = () => {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("class", "share-icon");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    icon.setAttribute("focusable", "false");
    icon.innerHTML =
      '<path d="M12 16V4M8 8l4-4 4 4M9 10H5v10h14V10h-4" ' +
      'fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round"/>';
    return icon;
  };

  const buildInstallCard = (mode) => {
    const card = document.createElement("aside");
    card.className = "install-card";
    card.setAttribute("aria-label", "Install Games");

    const title = document.createElement("h2");
    title.className = "install-card-title";
    title.textContent = "Add Games to your home screen";

    const dismiss = document.createElement("button");
    dismiss.className = "install-card-dismiss";
    dismiss.type = "button";
    dismiss.setAttribute("aria-label", "Dismiss install suggestion");
    dismiss.textContent = "×";
    dismiss.addEventListener("click", dismissInstallCard);

    card.append(title, dismiss);

    if (mode === "ios") {
      const instructions = document.createElement("p");
      instructions.className = "install-card-text";
      instructions.append(
        "Tap ",
        createShareIcon(),
        " Share, then Add to Home Screen.",
      );
      card.append(instructions);
    } else {
      const actions = document.createElement("div");
      actions.className = "install-card-actions";

      const install = document.createElement("button");
      install.className = "install-button";
      install.type = "button";
      install.textContent = "Install";
      install.addEventListener("click", chooseInstall);

      actions.append(install);
      card.append(actions);
    }

    card.hidden = true;
    document.body.append(card);
    return card;
  };

  const showInstallCard = (mode) => {
    if (isDismissed()) {
      return;
    }
    if (!installCard) {
      installCard = buildInstallCard(mode);
    }
    installCard.hidden = false;
    document.body.classList.add("install-card-open");
    setCardSpace();
  };

  window.addEventListener("resize", setCardSpace);

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    showInstallCard("install");
  });

  window.addEventListener("appinstalled", hideInstallCard);

  if (isIOS) {
    showInstallCard("ios");
  }
})();
