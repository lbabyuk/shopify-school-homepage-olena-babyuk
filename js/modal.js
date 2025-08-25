window.addEventListener("load", () => {
  const modal = document.querySelector("#modal");
  const closeBtn = document.querySelector("#closeModal");
  const form = document.querySelector("#emailForm");

  if (!localStorage.getItem("modalClosed")) {
    setTimeout(() => {
      modal.style.display = "flex";
    }, 1000);
  }

  const closeModal = () => {
    modal.style.display = "none";
    localStorage.setItem("modalClosed", "true");
  };

  closeBtn.addEventListener("click", closeModal);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    closeModal();
  });
});
