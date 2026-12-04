(() => {
  "use strict";

  const switches = [...document.querySelectorAll('input[type="checkbox"][name]')];
  const groups = document.querySelectorAll("fieldset");
  const mode = document.querySelector('[name="enabled"]');
  const language = document.querySelector("#language");
  const status = document.querySelector("#mode-status");
  const error = document.querySelector(".error");
  const labels = [...document.querySelectorAll("[data-message]")]
    .map((element) => [element, element.textContent]);
  const english = {
    language: "Language",
    mode: "Focus mode",
    navigation: "Home & navigation",
    watchPage: "Watch page",
    hideHomeFeed: "Hide the home feed",
    hideHomeSubscriptions: "Hide Subscriptions on Home",
    hideShorts: "Hide Shorts",
    hideRelatedVideos: "Hide related videos",
    hideEndRecommendations: "Hide end-of-video recommendations",
    disableAutoplay: "Turn off autoplay for recommended videos",
    hideComments: "Hide comments",
    disablePlaylists: "Disable playlists",
    storageError: "Your settings could not be saved or loaded.",
  };
  const modeStatus = {
    de: { active: "Aktiv", paused: "Pausiert" },
    en: { active: "Active", paused: "Paused" },
  };
  const pendingWrites = new Map();
  let savedSettings;

  function updateStatus() {
    const text = modeStatus[language.value][mode.checked ? "active" : "paused"];
    if (status.textContent !== text) status.textContent = text;
  }

  function showError() {
    error.hidden = false;
  }

  function applyLanguage(value) {
    const locale = value === "en" ? "en" : "de";
    language.value = locale;
    if (document.documentElement.lang === locale) return;

    document.documentElement.lang = locale;
    for (const [element, germanLabel] of labels) {
      element.textContent = locale === "en" ? english[element.dataset.message] : germanLabel;
    }
  }

  function render() {
    for (const input of switches) {
      input.checked = pendingWrites.get(input.name)?.value ?? savedSettings[input.name];
    }
    applyLanguage(pendingWrites.get("language")?.value ?? savedSettings.language);
    updateStatus();
  }

  ClearframeTubeSettings.subscribe((settings) => {
    savedSettings = settings;
    render();
    mode.disabled = false;
    language.disabled = false;
    for (const group of groups) group.disabled = false;
  }, showError, { language: "de" });

  document.addEventListener("change", async (event) => {
    const input = event.target;
    if (input !== language && !switches.includes(input)) return;

    const write = { value: input === language ? input.value : input.checked };
    pendingWrites.set(input.name, write);
    error.hidden = true;
    render();

    try {
      await chrome.storage.local.set({ [input.name]: write.value });
    } catch {
      if (pendingWrites.get(input.name) === write) {
        pendingWrites.delete(input.name);
        render();
        showError();
      }
    } finally {
      if (pendingWrites.get(input.name) === write) pendingWrites.delete(input.name);
    }
  });
})();
