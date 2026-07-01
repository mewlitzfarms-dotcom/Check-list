function setLocalDateTimeDefault() {
  const dateInput = document.getElementById("datetime");
  if (!(dateInput instanceof HTMLInputElement) || dateInput.value) {
    return;
  }

  const now = new Date();
  const localOffset = now.getTimezoneOffset();
  const localDate = new Date(now.getTime() - localOffset * 60000);
  dateInput.value = localDate.toISOString().slice(0, 16);
}

function setStatus(message, type) {
  const status = document.getElementById("form-status");
  if (!status) {
    return;
  }

  status.textContent = message;
  status.classList.remove("success", "error");
  if (type === "success" || type === "error") {
    status.classList.add(type);
  }
}

async function submitInspectionForm(event) {
  event.preventDefault();

  const form = event.currentTarget;
  if (!(form instanceof HTMLFormElement)) {
    setStatus("Invalid form submission state.", "error");
    return;
  }

  if (!form.reportValidity()) {
    return;
  }

  const submitButton = form.querySelector(".submit-btn");
  if (!(submitButton instanceof HTMLButtonElement)) {
    setStatus("Submit button was not found.", "error");
    return;
  }

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";
  setStatus("Saving inspection...", "");

  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const responseBody = await response.json();
    if (!response.ok) {
      throw new Error(responseBody.error || "Unable to save inspection.");
    }

    form.reset();
    setLocalDateTimeDefault();
    setStatus("Inspection saved successfully.", "success");
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save inspection.";
    setStatus(message, "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Inspection Form";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setLocalDateTimeDefault();
  const form = document.getElementById("inspection-form");
  if (form instanceof HTMLFormElement) {
    form.addEventListener("submit", submitInspectionForm);
  } else {
    setStatus("Inspection form could not be loaded.", "error");
  }
});
