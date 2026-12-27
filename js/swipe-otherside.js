export function initOtherSideSwipe(heroEl, targetUrl = "/otherside/") {
  if (!heroEl) return;
  let startX = null;
  let startY = null;
  heroEl.style.touchAction = "pan-y";

  heroEl.addEventListener("pointerdown", (e) => {
    if (window.scrollY > 16) return;
    startX = e.clientX;
    startY = e.clientY;
  });

  heroEl.addEventListener("pointerup", (e) => {
    if (startX === null || startY === null) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = null;
    startY = null;
    if (dx > 72 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      window.location.href = targetUrl;
    }
  });
}
