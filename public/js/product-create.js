// CREATE: send a new product to the backend.
import { api } from "./api.js";

export const createProduct = (product) => api("/api/products", "POST", product);
