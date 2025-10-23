// Initialize EmailJS
(function() {
  emailjs.init("YOUR_PUBLIC_KEY"); // replace with your actual EmailJS Public Key
})();

// Form submit event
document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      document.getElementById("form-status").textContent = "✅ Message sent successfully!";
      this.reset();
    })
    .catch((error) => {
      document.getElementById("form-status").textContent = "❌ Failed to send message. Try again.";
      console.error("EmailJS error:", error);
    });
});
