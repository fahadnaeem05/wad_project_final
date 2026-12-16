// Entry point for the shirts, shoes and caps pages.
// It connects the page (form + buttons) to the create / edit / delete / render files.
import { $ } from "./api.js";
import { loadProducts } from "./product-render.js";
import { createProduct } from "./product-create.js";
import { updateProduct, startEdit } from "./product-edit.js";
import { confirmAndDelete } from "./product-delete.js";

const grid = $("productGrid");

if (grid) {
  const category = grid.dataset.category;
  const state = { products: [] };
  const messageColors = { ok: "text-green-700", error: "text-red-600", info: "text-gray-600" };
  const fields = ["name", "desc", "price", "img", "category"];

  // Everything on the page that the other files need to touch.
  const ui = {
    fields,
    form: $("productForm"),
    productId: $("productId"),
    submitButton: $("productSubmit"),
    cancelEditButton: $("cancelEdit"),
    formMessage: $("productFormMessage"),
    input: (field) => $("product" + field[0].toUpperCase() + field.slice(1)),
    showMessage(text, type = "info") {
      ui.formMessage.textContent = text;
      ui.formMessage.className = `text-sm md:col-span-2 ${messageColors[type]}`;
    }
  };

  const reload = () => loadProducts(grid, category, state);

  function resetForm() {
    ui.form.reset();
    ui.productId.value = "";
    ui.input("category").value = category;
    ui.submitButton.textContent = "Add product";
    ui.cancelEditButton.classList.add("hidden");
    ui.showMessage("");
  }

  // Add or save changes
  ui.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const id = ui.productId.value;
    const product = Object.fromEntries(fields.map((f) => [f, ui.input(f).value.trim()]));
    ui.submitButton.disabled = true;
    try {
      await (id ? updateProduct(id, product) : createProduct(product));
      resetForm();
      ui.showMessage(id ? "Product updated successfully." : "Product added successfully.", "ok");
      await reload();
    } catch (error) {
      ui.showMessage(error.message, "error");
    } finally {
      ui.submitButton.disabled = false;
    }
  });

  ui.cancelEditButton.addEventListener("click", resetForm);

  // Edit and Delete buttons
  grid.addEventListener("click", (event) => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
      const product = state.products.find((p) => p._id === editButton.dataset.edit);
      if (product) startEdit(product, ui);
    }
    if (deleteButton) confirmAndDelete(deleteButton, reload);
  });

  reload();
}
