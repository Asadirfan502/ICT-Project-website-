// ===== Trip form: validation + confirmation message =====

// 1. Find the form on the page
const tripForm = document.getElementById("tripForm");

// 2. Only run this code if the page has the form.
//    (Your other pages also load script.js, and this stops errors there.)
if (tripForm) {

  // 3. Get each input from the page (the names match the "id" in form.html)
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const destinationInput = document.getElementById("destination");
  const budgetInput = document.getElementById("budget");
  const confirmation = document.getElementById("confirmation");

  // 4. Show a red error message under a field
  function showError(input, message) {
    const errorBox = document.getElementById(input.id + "Error");
    errorBox.textContent = message;
    input.classList.add("invalid");
  }

  // 5. Remove the error from a field
  function clearError(input) {
    const errorBox = document.getElementById(input.id + "Error");
    errorBox.textContent = "";
    input.classList.remove("invalid");
  }

  // 6. Check the name. Returns true if OK, false if there is a problem.
  function validateName() {
    const value = nameInput.value.trim(); // trim() removes extra spaces

    if (value === "") {
      showError(nameInput, "Enter your name.");
      return false;
    }
    if (value.length < 2) {
      showError(nameInput, "Your name must be at least 2 characters.");
      return false;
    }
    // Only letters, spaces, dots, apostrophes and dashes are allowed
    if (!/^[A-Za-z\s.'-]+$/.test(value)) {
      showError(nameInput, "Use letters only. Numbers are not allowed.");
      return false;
    }

    clearError(nameInput);
    return true;
  }

  // 7. Check the email
  function validateEmail() {
    const value = emailInput.value.trim();

    if (value === "") {
      showError(emailInput, "Enter your email address.");
      return false;
    }
    // The email must look like: something@something.something
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showError(emailInput, "Enter a valid email, like name@example.com.");
      return false;
    }

    clearError(emailInput);
    return true;
  }

  // 8. Check the destination dropdown
  function validateDestination() {
    if (destinationInput.value === "") {
      showError(destinationInput, "Choose a destination from the list.");
      return false;
    }

    clearError(destinationInput);
    return true;
  }

  // 9. Check the budget (change 5000 if you want a different minimum)
  function validateBudget() {
    const value = budgetInput.value.trim();

    if (value === "") {
      showError(budgetInput, "Enter your budget in PKR.");
      return false;
    }
    if (isNaN(value) || Number(value) <= 0) {
      showError(budgetInput, "Budget must be a number greater than 0.");
      return false;
    }
    if (Number(value) < 5000) {
      showError(budgetInput, "Budget must be at least PKR 5,000.");
      return false;
    }

    clearError(budgetInput);
    return true;
  }

  // 10. After an error appears, re-check the field while the person fixes it
  nameInput.addEventListener("input", function () {
    if (nameInput.classList.contains("invalid")) {
      validateName();
    }
  });

  emailInput.addEventListener("input", function () {
    if (emailInput.classList.contains("invalid")) {
      validateEmail();
    }
  });

  budgetInput.addEventListener("input", function () {
    if (budgetInput.classList.contains("invalid")) {
      validateBudget();
    }
  });

  destinationInput.addEventListener("change", validateDestination);

  // 11. This runs when the Submit button is clicked
  tripForm.addEventListener("submit", function (event) {
    event.preventDefault();     // stops the page from reloading
    confirmation.hidden = true; // hide any old confirmation message

    // Check all four fields
    const nameOk = validateName();
    const emailOk = validateEmail();
    const destinationOk = validateDestination();
    const budgetOk = validateBudget();

    if (nameOk && emailOk && destinationOk && budgetOk) {
      // Everything is correct: build the confirmation message
      const budgetText = Number(budgetInput.value).toLocaleString("en-US"); // 50000 becomes 50,000

      confirmation.textContent =
        "Thank you, " + nameInput.value.trim() + "! " +
        "We have received your request for " + destinationInput.value +
        " with a budget of PKR " + budgetText + ". " +
        "We will email " + emailInput.value.trim() + " soon.";

      confirmation.hidden = false; // show the message
      tripForm.reset();            // clear the form
    } else {
      // Something is wrong: put the cursor in the first field with an error
      const firstError = tripForm.querySelector(".invalid");
      if (firstError) {
        firstError.focus();
      }
    }
  });
}