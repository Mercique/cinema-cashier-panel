export function accountDialog(button, modal) {
  button.addEventListener("click", () => {
    modal.showModal();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
}
