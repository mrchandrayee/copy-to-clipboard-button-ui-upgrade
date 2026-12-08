(() => {
  const SAMPLE_TEXT = "Copy to Clipboard Button UI Upgrade — HTML | CSS | JavaScript";
  const status = document.querySelector(".status-message");
  const buttons = document.querySelectorAll("[data-copy]");
  const resetTimers = new WeakMap();

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.setAttribute("readonly", "");
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.appendChild(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    if (!copied) throw new Error("Clipboard copy was not permitted");
  }

  function resetButton(button) {
    button.classList.remove("copied");
    button.querySelector(".button-text, .premium-text").textContent = "Copy";
    button.setAttribute("aria-label", "Copy sample text");
  }

  buttons.forEach(button => {
    button.addEventListener("click", async () => {
      const label = button.querySelector(".button-text, .premium-text");
      clearTimeout(resetTimers.get(button));
      try {
        await copyText(SAMPLE_TEXT);
        button.classList.remove("copied");
        // Restart the premium CSS animations on repeated clicks.
        void button.offsetWidth;
        button.classList.add("copied");
        label.textContent = "Copied!";
        button.setAttribute("aria-label", "Copied to clipboard");
        status.textContent = "Text copied to clipboard successfully.";
        resetTimers.set(button, setTimeout(() => resetButton(button), 2200));
      } catch (error) {
        status.textContent = "Copy failed. Your browser may block clipboard access on this page.";
        button.classList.remove("copied");
        label.textContent = "Try Again";
      }
    });
  });
})();