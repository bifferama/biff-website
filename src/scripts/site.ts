import { errorText, formThanks } from "../lib/form-messages";

document.querySelectorAll<HTMLFormElement>("form[data-enhance]").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = form.querySelector<HTMLElement>("[data-status]");
    const alertBox = form.querySelector<HTMLElement>("[data-alert]");
    const button = form.querySelector<HTMLButtonElement>("button[type='submit']");
    if (button) button.disabled = true;
    if (status) status.textContent = "";
    if (alertBox) alertBox.textContent = "";
    const formKey = form.getAttribute("data-form") || "contact";
    try {
      const data = Object.fromEntries(new FormData(form).entries());
      const response = await fetch(form.action, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        if (alertBox) alertBox.textContent = errorText(payload.message ?? "server");
        alertBox?.focus();
        return;
      }
      if (status) status.textContent = formThanks[formKey] ?? formThanks.contact;
      form.reset();
      status?.focus();
    } catch {
      if (alertBox) alertBox.textContent = errorText("server");
      alertBox?.focus();
    } finally {
      if (button) button.disabled = false;
    }
  });
});

document.querySelector<HTMLButtonElement>("[data-print]")?.addEventListener("click", () => {
  window.print();
});
