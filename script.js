const form = document.getElementById("contactForm");
const msgBox = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  // to get el values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // to clear old message
  msgBox.textContent = "";
  msgBox.className = "";

  //  validation
  if (!name || !email || !subject || !message) {
    msgBox.textContent = "⚠️ Please fill all fields.";
    msgBox.classList.add("error");
    return;
  }

  // to check the email
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    msgBox.textContent = "⚠️ Please enter a valid email.";
    msgBox.classList.add("error");
    return;
  }

  // if all good
  msgBox.textContent = "✅ Form submitted successfully";
  msgBox.classList.add("success");
  form.reset();
});
