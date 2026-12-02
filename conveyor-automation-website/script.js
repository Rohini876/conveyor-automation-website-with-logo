document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }

  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });

  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      // IMPORTANT: Replace this with the official company enquiry email.
      const recipient = "YOUR_COMPANY_EMAIL@example.com";
      const data = new FormData(form);
      const subject = `Website Enquiry - ${data.get("product") || "Conveyor Automation"}`;
      const body = [
        "New website enquiry",
        "",
        `Name: ${data.get("name")}`,
        `Company: ${data.get("company") || "Not provided"}`,
        `Email: ${data.get("email")}`,
        `Phone: ${data.get("phone")}`,
        `Interested in: ${data.get("product") || "Not specified"}`,
        "",
        "Requirement:",
        data.get("message")
      ].join("\n");

      const status = document.getElementById("formStatus");
      if (recipient.includes("YOUR_COMPANY_EMAIL")) {
        status.textContent = "Form validation works. To send enquiries, first replace YOUR_COMPANY_EMAIL@example.com in script.js with the official company email address.";
        status.style.color = "#b45309";
        return;
      }
      status.textContent = "Opening your email application. Please review the message and press Send.";
      status.style.color = "#187447";
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
});
