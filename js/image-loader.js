(function () {
  function promoteDeferredImages() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection && connection.saveData) {
      return;
    }

    document.querySelectorAll('img[loading="lazy"]').forEach((image) => {
      if (image.complete && image.naturalWidth > 0) {
        return;
      }
      image.setAttribute("fetchpriority", "low");
      image.loading = "eager";
    });
  }

  function schedulePromotion() {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(promoteDeferredImages, { timeout: 1800 });
    } else {
      window.setTimeout(promoteDeferredImages, 1200);
    }
  }

  if (document.readyState === "complete") {
    schedulePromotion();
  } else {
    window.addEventListener("load", schedulePromotion, { once: true });
  }
})();
