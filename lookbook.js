/* 
================================================================
   DESORDRE — LOOKBOOK SCRIPTS
================================================================
*/

document.addEventListener("DOMContentLoaded", () => {
  initLookbookHotspots();
});

function initLookbookHotspots() {
  const hotspots = document.querySelectorAll(".hotspot");

  hotspots.forEach(hotspot => {
    // Touch support for mobile devices
    hotspot.addEventListener("click", (e) => {
      // If click was inside the card itself (e.g., clicking the link), let it pass
      if (e.target.closest(".hotspot-card")) {
        return;
      }
      
      e.preventDefault();
      e.stopPropagation();

      const isActive = hotspot.classList.contains("active");

      // Close all other hotspots
      hotspots.forEach(h => h.classList.remove("active"));

      if (!isActive) {
        hotspot.classList.add("active");
      }
    });
  });

  // Clicking anywhere on page closes all active hotspots
  document.addEventListener("click", () => {
    hotspots.forEach(h => h.classList.remove("active"));
  });
}
