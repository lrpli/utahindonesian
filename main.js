document.addEventListener("DOMContentLoaded", () => {
  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const copyEmailButton = document.getElementById("copy-email");
  const copyResult = document.getElementById("copy-result");
  if (copyEmailButton && copyResult) {
    copyEmailButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("info@cswc.us");
        copyResult.textContent = "Email copied: info@cswc.us";
      } catch (error) {
        copyResult.textContent = "Unable to copy automatically. Please copy: info@cswc.us";
      }
    });
  }

  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (form && formStatus) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const subject = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please complete all required fields.";
        return;
      }

      const body = [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n");

      const mailto = `mailto:info@cswc.us?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      formStatus.textContent = "Opening your email client with a prepared draft...";
    });
  }
});
