const form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");

  emailError.textContent = "";
  passwordError.textContent = "";

  let isValid = true;

  if (!email.includes("@")) {
    emailError.textContent = "Email must contain @ symbol";
    isValid = false;
  }

  if (password.length <= 6) {
    passwordError.textContent = "Password must be longer than 6 characters";
    isValid = false;
  }

  if (isValid) {
    alert("Form Submitted Successfully!");
  }

});