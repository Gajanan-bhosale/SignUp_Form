const form = document.getElementById("signupForm");

const fullName = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const fullNameError = document.getElementById("fullnameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");

const message = document.getElementById("message");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  fullName.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  message.textContent = "";

  if (fullName.value.trim() === "") {
    fullNameError.textContent = "full Name is required";
    isValid = false;
  } else if (fullName.value.trim().length < 3) {
    fullNameError.textContent = "Name should be at least 3 characters";
    isValid = false;
  }

  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Please enter a valid email";
    isValid = false;
  }

  if (!passwordPattern.test(password.value)) {
    passwordError.textContent =
      "Password must contain 8 characters, uppercase, lowercase, number and special character.";
    isValid = false;
  }

  if (password.value !== confirmPassword.value) {
    confirmError.textContent = "Password do not match.";
    isValid = false;
  }

  if (isValid) {
    message.style.color = "green";
    message.textContent = "Signup Successful!";
    form.reset();
  }
});
