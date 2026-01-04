document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const sidePanel = document.getElementById("side-panel");
  const panelImg = document.getElementById("panel-img");
  const panelName = document.getElementById("panel-name");
  const panelDesc = document.getElementById("panel-desc");
  const closeBtn = document.getElementById("close-btn");

  // Open side panel when clicking a card
  cards.forEach(card => {
    card.addEventListener("click", () => {
      panelImg.src = card.dataset.img;
      panelName.textContent = card.dataset.name;
      panelDesc.textContent = card.dataset.desc;
      sidePanel.classList.add("open");
    });
  });

  // Close panel when clicking the X
  closeBtn.addEventListener("click", () => {
    sidePanel.classList.remove("open");
  });
});
