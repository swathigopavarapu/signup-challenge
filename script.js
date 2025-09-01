const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");
const form = document.getElementById("signupForm");
// Email validation
function validateEmail() {
  const value = emailInput.value.trim();
  if (value.length <= 3 || !value.includes("@") || !value.includes(".")) {
    emailError.textContent = "Enter a valid email (must include @ and .)";
    return false;
  }
  emailError.textContent = "";
  return true;
}
// Password validation
function validatePassword() {
  const value = passwordInput.value.trim();
  if (value.length <= 8) {
    passwordError.textContent = "Password must be at least 9 characters long";
    return false;
  }
  passwordError.textContent = "";
  return true;
}
// Show success if both pass
function checkValidation() {
  if (validateEmail() && validatePassword()) {
    successMessage.textContent = "All good to go!";
  } else {
    successMessage.textContent = "";
  }
}
// Live validation
emailInput.addEventListener("input", () => {
  validateEmail();
  checkValidation();
});
passwordInput.addEventListener("input", () => {
  validatePassword();
  checkValidation();
});
// Form submit handler
form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  if (!validateEmail() || !validatePassword()) {
    successMessage.textContent = "";
    return;
  }
  // confirmation
  const confirmSignup = confirm("Do you want to submit?");
  if (confirmSignup) {
    alert("Successful signup!");
    form.reset();
    successMessage.textContent = "";
  } else {
    form.reset();
    successMessage.textContent = "";
  }
});
