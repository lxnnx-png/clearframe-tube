(() => {
  "use strict";

  const defaults = Object.freeze({
    enabled: true,
    hideHomeFeed: true,
    hideHomeSubscriptions: false,
    hideRelatedVideos: true,
    hideEndRecommendations: true,
    disableAutoplay: true,
    hideShorts: false,
    hideComments: false,
    disablePlaylists: false,
  });

  function subscribe(onSettings, onError = console.warn, extraDefaults = {}) {
    const initialValues = { ...defaults, ...extraDefaults };
    const keys = Object.keys(initialValues);
    const values = { ...initialValues };
    const seenChanges = new Set();
    let loaded = false;

    function withDefault(key, value) {
      return typeof value === typeof initialValues[key] ? value : initialValues[key];
    }

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;

      let changed = false;
      for (const key of keys) {
        if (!Object.hasOwn(changes, key)) continue;

        if (!loaded) seenChanges.add(key);
        const nextValue = withDefault(key, changes[key].newValue);
        changed ||= values[key] !== nextValue;
        values[key] = nextValue;
      }
      if (loaded && changed) onSettings({ ...values });
    });

    chrome.storage.local.get(initialValues).then((stored) => {
      for (const key of keys) {
        if (!seenChanges.has(key)) {
          values[key] = withDefault(key, stored[key]);
        }
      }
    }).catch(onError).finally(() => {
      loaded = true;
      seenChanges.clear();
      onSettings({ ...values });
    });
  }

  globalThis.ClearframeTubeSettings = Object.freeze({ subscribe });
})();
