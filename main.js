const form = document.getElementById("form");

const content = document.getElementById("content");

const success = document.getElementById("success");

const emailInput = document.getElementById("email");

const errorMessage = document.getElementById("email-error");

const emailMessage = document.getElementById("message-email");

const resetButton = document.getElementById("reset-btn");

const successTitle = document.getElementById("success-title");

function validateEmail(email){

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return regex.test(email);
}

form.addEventListener("submit", (event) => {

  event.preventDefault();

  const email = emailInput.value.trim();

  if(validateEmail(email)){

    errorMessage.hidden = true;

    emailInput.classList.remove(
      "newsletter-form__input--error"
    );

    emailInput.removeAttribute("aria-invalid");

    emailMessage.textContent = email;

    content.hidden = true;

    success.hidden = false;

    successTitle.focus();

  } else {

    errorMessage.hidden = false;

    emailInput.classList.add(
      "newsletter-form__input--error"
    );

    emailInput.setAttribute(
      "aria-invalid",
      "true"
    );

    emailInput.focus();
  }
});

emailInput.addEventListener("input", () => {

  emailInput.classList.remove(
    "newsletter-form__input--error"
  );

  emailInput.removeAttribute("aria-invalid");
});

resetButton.addEventListener("click", () => {

  success.hidden = true;

  content.hidden = false;

  form.reset();

  errorMessage.hidden = true;

  emailInput.classList.remove(
    "newsletter-form__input--error"
  );

  emailInput.removeAttribute("aria-invalid");

  emailInput.focus();
});