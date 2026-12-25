export function bindDialog(button, modal) {
  button.addEventListener("click", () => modal.showModal());
  // Форма занимает всё окно, поэтому клик по самому dialog означает клик по фону.
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
}
