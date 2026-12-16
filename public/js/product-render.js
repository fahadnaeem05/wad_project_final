// READ: load products from the backend and draw them on the page.
import { api, escapeHTML } from "./api.js";

export const productCard = (p) => `
    <article class="group">
      <div class="overflow-hidden rounded-xl bg-gray-100">
        <img src="${escapeHTML(p.img)}" alt="${escapeHTML(p.name)}"
          class="w-full aspect-[4/5] object-cover transition duration-500 group-hover:scale-105" loading="lazy">
      </div>
      <div class="pt-4">
        <h2 class="font-bold text-lg">${escapeHTML(p.name)}</h2>
        <p class="text-sm text-gray-500 mt-1">${escapeHTML(p.desc)}</p>
        <p class="font-semibold mt-3">Rs. ${Number(p.price).toLocaleString()}</p>
        <div class="flex gap-3 mt-4">
          <button type="button" data-edit="${escapeHTML(p._id)}"
            class="border border-black rounded-full px-5 py-2 text-sm font-semibold hover:bg-gray-100">Edit</button>
          <button type="button" data-delete="${escapeHTML(p._id)}"
            class="bg-black text-white rounded-full px-5 py-2 text-sm font-semibold hover:bg-gray-700">Delete</button>
        </div>
      </div>
    </article>`;

// Fetches the products of one category and fills the grid.
// The list is kept in state.products so the Edit button can find a product later.
export async function loadProducts(grid, category, state) {
  try {
    state.products = await api(`/api/products?${new URLSearchParams({ category })}`);
    grid.innerHTML = state.products.length
      ? state.products.map(productCard).join("")
      : '<p class="text-gray-500 col-span-full">No products found.</p>';
  } catch (error) {
    grid.innerHTML = `<p class="text-red-600 col-span-full">${escapeHTML(error.message)}</p>`;
  }
}
