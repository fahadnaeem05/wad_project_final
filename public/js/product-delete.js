// DELETE: ask for confirmation, then remove the product.
import { api } from "./api.js";

export const deleteProduct = (id) => api(`/api/products/${id}`, "DELETE");

export async function confirmAndDelete(button, reload) {
  if (!confirm("Are you sure you want to delete this product?")) return;
  button.disabled = true;
  try {
    await deleteProduct(button.dataset.delete);
    await reload();
  } catch (error) {
    alert(error.message);
    button.disabled = false;
  }
}
