const toneClassMap = {
  slate: "tone-slate",
  blue: "tone-blue",
  green: "tone-green",
  warning: "tone-warning"
};

function setTone(element, tone) {
  element.classList.remove(...Object.values(toneClassMap));
  element.classList.add(toneClassMap[tone] ?? toneClassMap.slate);
}

function render(config) {
  const appTitle = document.getElementById("app-title");
  const versionString = document.getElementById("version-string");
  const featureFlag = document.getElementById("feature-flag");
  const topBanner = document.getElementById("top-banner");
  const experimentalBanner = document.getElementById("experimental-banner");

  appTitle.textContent = config.appTitle;
  versionString.textContent = config.version;
  featureFlag.textContent = config.featureFlags.showExperimentalBanner ? "on" : "off";

  topBanner.textContent = config.topBanner.text;
  setTone(topBanner, config.topBanner.tone);

  if (config.featureFlags.showExperimentalBanner) {
    experimentalBanner.textContent = config.experimentalBanner.text;
    experimentalBanner.classList.remove("is-hidden");
    setTone(experimentalBanner, config.experimentalBanner.tone);
  } else {
    experimentalBanner.textContent = "";
    experimentalBanner.classList.add("is-hidden");
  }
}

async function init() {
  try {
    const response = await fetch("./config.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`Failed to load config: ${response.status}`);
    }

    const config = await response.json();
    render(config);
  } catch (error) {
    const topBanner = document.getElementById("top-banner");
    const appTitle = document.getElementById("app-title");
    const versionString = document.getElementById("version-string");
    const featureFlag = document.getElementById("feature-flag");

    appTitle.textContent = "Nyx Demo Status Page";
    versionString.textContent = "unavailable";
    featureFlag.textContent = "unknown";
    topBanner.textContent = "Unable to load config";
    setTone(topBanner, "warning");
    console.error(error);
  }
}

init();
