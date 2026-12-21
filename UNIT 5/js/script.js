const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const message = document.getElementById("message").value.trim();

  if (message.length === 0) {
    formMessage.textContent = "Please write a message first.";
    return;
  }

  formMessage.textContent = "Thank you! Your demo message has been received on this page.";
  contactForm.reset();
});