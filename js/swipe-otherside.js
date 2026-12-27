(function () {
  const hero = document.getElementById("hero");
  if (!hero) return;

  let startX = null;
  let startY = null;

  hero.addEventListener("pointerdown", (e) => {
    if (window.scrollY > 16) return;
    startX = e.clientX;
    startY = e.clientY;
  });

  hero.addEventListener("pointerup", (e) => {
    if (startX === null || startY === null) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = null;
    startY = null;

    if (dx > 72 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      window.location.href = "/otherside/";
    }
  });
})();
