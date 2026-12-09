function initOrderDialog() {
  const dialog = document.querySelector("#order-dialog");
  if (!dialog) return;

  const form = dialog.querySelector("[data-request-form]");
  const selection = dialog.querySelector("[data-selected-product]");
  const label = dialog.querySelector("[data-selected-label]");

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-dialog]");
    if (!trigger || dialog.open) return;
    form.reset();
    selection.value = trigger.dataset.product || "";
    label.textContent = selection.value;
    label.hidden = !selection.value;
    dialog.showModal();
  });
  dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
}
