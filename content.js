(() => {
  "use strict";

  const features = {
    hideHomeFeed: "home-feed",
    hideHomeSubscriptions: "home-subscriptions",
    hideRelatedVideos: "related",
    hideEndRecommendations: "end-recommendations",
    hideShorts: "shorts",
    hideComments: "comments",
    disablePlaylists: "playlists",
  };

  const playerSelector = "#movie_player";
  const autoplaySelector = ".ytp-autonav-toggle-button";
  const autoplayAttributes = ["aria-checked", "aria-pressed", "data-autoplay-enabled"];
  const routeAttributes = ["data-clearframe-tube-route", "data-clearframe-tube"];

  let settings;
  let currentUrl;
  let player = null;
  let autoplayTimer = 0;
  let attemptedAutoplay = false;

  function routeFor(path) {
    if (path === "/") return "home";
    if (path === "/watch") return "watch";
    if (path === "/results") return "search";
    if (/^\/(?:@[^/]+|(?:channel|c|user)\/[^/]+)(?:\/|$)/.test(path)) return "channel";
    return "other";
  }

  function supportsPage(path) {
    return !/^\/(?:embed|live_chat(?:_replay)?)(?:\/|$)/.test(path);
  }

  function shouldManageAutoplay(url) {
    return url.pathname === "/watch" && settings.disableAutoplay
      && (!url.searchParams.has("list") || settings.disablePlaylists);
  }

  function updatePage() {
    const url = new URL(location.href);
    const previousUrl = currentUrl;
    currentUrl = url;

    if (!document.documentElement || !settings) return;

    const root = document.documentElement;
    const route = routeFor(url.pathname);
    if (!settings.enabled || !supportsPage(url.pathname)) {
      for (const attribute of routeAttributes) root.removeAttribute(attribute);
      observePlayer(null);
      return;
    }

    const enabledFeatures = Object.keys(features)
      .filter((key) => settings[key])
      .map((key) => features[key]);
    root.setAttribute("data-clearframe-tube-route", route);
    root.setAttribute("data-clearframe-tube", enabledFeatures.join(" "));

    if (!shouldManageAutoplay(url)) {
      observePlayer(null);
      return;
    }

    if (previousUrl?.searchParams.get("v") !== url.searchParams.get("v")) {
      attemptedAutoplay = false;
    }
    observePlayer(document.querySelector(playerSelector));
    scheduleAutoplayCheck();
  }

  function observePlayer(nextPlayer) {
    if (player === nextPlayer) return;

    playerObserver.disconnect();
    clearTimeout(autoplayTimer);
    autoplayTimer = 0;
    attemptedAutoplay = false;
    player = nextPlayer;

    if (player) {
      playerObserver.observe(player, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: autoplayAttributes,
      });
    }
  }

  function scheduleAutoplayCheck() {
    if (player && !autoplayTimer) {
      autoplayTimer = setTimeout(checkAutoplay, 0);
    }
  }

  function checkAutoplay() {
    autoplayTimer = 0;
    if (location.href !== currentUrl?.href || !player?.isConnected) {
      updatePage();
      return;
    }

    const toggle = player.querySelector(autoplaySelector);
    if (!(toggle instanceof HTMLElement)) return;
    const button = toggle.closest('button, [role="switch"]') ?? toggle;
    if (button.matches(':disabled, [aria-disabled="true"]')) return;

    const states = [toggle, button].flatMap((element) =>
      autoplayAttributes.map((attribute) => element.getAttribute(attribute))
    ).filter((value) => value === "true" || value === "false");

    if (states.length === 0) return;
    if (states.every((value) => value === "false")) {
      attemptedAutoplay = false;
    } else if (states.every((value) => value === "true") && !attemptedAutoplay) {
      // Wait for a confirmed off state before another attempt in this player.
      attemptedAutoplay = true;
      toggle.click();
    }
  }

  function includesAutoplayToggle(node) {
    return node instanceof Element
      && (node.matches(autoplaySelector) || node.querySelector(autoplaySelector));
  }

  const playerObserver = new MutationObserver((records) => {
    const controlChanged = records.some((record) => {
      if (record.type === "attributes") {
        return record.target.matches(autoplaySelector)
          || record.target.querySelector(autoplaySelector);
      }
      return [...record.addedNodes, ...record.removedNodes].some(includesAutoplayToggle);
    });
    if (controlChanged) scheduleAutoplayCheck();
  });

  function includesPlayer(node) {
    return node instanceof Element && (node.matches(playerSelector) || node.querySelector(playerSelector));
  }

  const documentObserver = new MutationObserver((records) => {
    if (location.href !== currentUrl?.href || records.some(({ target }) => target === document)) {
      updatePage();
      return;
    }
    if (!shouldManageAutoplay(currentUrl)) return;

    if ((player && !player.isConnected)
      || (!player && records.some(({ addedNodes }) => [...addedNodes].some(includesPlayer)))) {
      updatePage();
    }
  });

  for (const event of ["yt-navigate-finish", "yt-page-data-updated", "popstate", "pageshow"]) {
    window.addEventListener(event, updatePage, true);
  }
  window.navigation?.addEventListener("currententrychange", updatePage);

  window.addEventListener("click", (event) => {
    if (!settings?.enabled || !settings.disablePlaylists || !supportsPage(location.pathname)
      || event.defaultPrevented
      || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const link = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
    if (!link?.hasAttribute("href") || link.hasAttribute("download")
      || (link.target && link.target.toLowerCase() !== "_self")) return;

    if (!URL.canParse(link.href)) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname !== "/watch" || url.username || url.password
      || url.searchParams.getAll("v").length !== 1 || !/^[\w-]{11}$/.test(url.searchParams.get("v"))
      || url.searchParams.getAll("list").length !== 1 || !url.searchParams.get("list")) return;

    const videoParams = url.search.slice(1).split("&").filter((parameter) => {
      const name = new URLSearchParams("?" + parameter).keys().next().value;
      return name !== "list" && name !== "index";
    });
    url.search = videoParams.join("&");
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(url.href);
  }, true);

  ClearframeTubeSettings.subscribe((nextSettings) => {
    if (settings?.enabled !== nextSettings.enabled) {
      if (nextSettings.enabled) {
        documentObserver.observe(document, { childList: true, subtree: true });
      } else {
        documentObserver.disconnect();
      }
    }
    settings = nextSettings;
    updatePage();
  });
})();
