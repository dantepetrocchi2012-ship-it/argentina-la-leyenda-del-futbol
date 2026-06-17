(function () {
  const textStorageKey = "argentina-world-cup-page-content";
  const imageStorageKey = "argentina-world-cup-page-images";
  const savedTextSelector = [
    "main h1",
    "main h2",
    "main h3",
    "main p",
    "main .year",
    "main dt",
    "main dd",
    "main time",
    "main .timeline span",
    "main .table-row span",
    "main .icon-grid span"
  ].join(",");

  function readStoredJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch (error) {
      return {};
    }
  }

  function applySavedText() {
    const savedContent = readStoredJson(textStorageKey);
    Array.from(document.querySelectorAll(savedTextSelector)).forEach((item, index) => {
      const savedValue = savedContent[`content-${index}`];
      if (typeof savedValue === "string") {
        item.innerHTML = savedValue;
      }
    });
  }

  function applySavedImages() {
    const savedImages = readStoredJson(imageStorageKey);
    Array.from(document.querySelectorAll("[data-image-key]")).forEach((item) => {
      const savedValue = savedImages[item.dataset.imageKey];
      if (typeof savedValue !== "string") {
        return;
      }

      if (item.tagName === "IMG") {
        item.src = savedValue;
      } else {
        item.style.setProperty("--hero-image", toCssUrl(savedValue));
      }
    });
  }

  function toCssUrl(value) {
    if (value.trim().startsWith("url(")) {
      return value;
    }

    return `url("${value.replace(/"/g, '\\"')}")`;
  }

  applySavedText();
  applySavedImages();
})();
