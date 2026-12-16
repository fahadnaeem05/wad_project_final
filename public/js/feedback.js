// Script for the feedback page.
import { $, api } from "./api.js";

const form = $("feedbackForm");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const feedback = {
      name: $("name").value.trim(),
      email: $("email").value.trim(),
      rating: $("rating").value,
      message: $("message").value.trim()
    };
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Sending...";
    try {
      await api("/api/feedback", "POST", feedback);
      alert("Thank you! Your feedback was saved.");
      form.reset();
    } catch (error) {
      alert(`Could not submit feedback: ${error.message}`);
    } finally {
      button.disabled = false;
      button.textContent = "Submit";
    }
  });
}
