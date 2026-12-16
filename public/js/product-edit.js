// UPDATE: fill the form with a product, then save the changes.
import { api } from "./api.js";

export const updateProduct = (id, product) => api(`/api/products/${id}`, "PUT", product);

// Puts the product's values into the form and switches it to "edit mode".
export function startEdit(product, ui) {
  ui.productId.value = product._id;
  ui.fields.forEach((f) => (ui.input(f).value = product[f]));
  ui.submitButton.textContent = "Save changes";
  ui.cancelEditButton.classList.remove("hidden");
  ui.showMessage("Editing product. Update the fields and save.");
  ui.form.scrollIntoView({ behavior: "smooth", block: "center" });
}
