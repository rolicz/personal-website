document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;

  const sel = btn.getAttribute("data-copy");
  const el = document.querySelector(sel);
  if (!el) return;

  try {
    await navigator.clipboard.writeText(el.textContent.trim());
    const old = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = old), 900);
  } catch {
    // fallback: select text (works in most browsers)
    const range = document.createRange();
    range.selectNodeContents(el);
    const selObj = window.getSelection();
    selObj.removeAllRanges();
    selObj.addRange(range);
  }
});
