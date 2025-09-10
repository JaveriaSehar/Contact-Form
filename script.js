document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Grab form values
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Simple validation
  if (!name || !email || !subject || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // Email validation regex
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  // Simulate form submission
  alert("Form submitted successfully!");

  // Optionally, reset the form
  document.getElementById("contact-form").reset();
});
